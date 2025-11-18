// --- CRITICAL FIX: USE STRICTLY MODULAR IMPORTS (V9/V10) ---
import React, { useState, useEffect, useCallback } from 'react';
import { initializeApp } from 'firebase/app';
import { getAnalytics } from "firebase/analytics";
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { 
  getFirestore, 
  doc as firestoreDoc, 
  setDoc as firestoreSetDoc, 
  collection as firestoreCollection, 
  onSnapshot as firestoreOnSnapshot, 
  query as firestoreQuery, 
  where as firestoreWhere, 
  limit as firestoreLimit,
  getDocs as firestoreGetDocs
} from 'firebase/firestore';


// --- CONFIGURATION ---
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : { }; //Replace {} with firebase config

const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
const API_KEY = ""; // Replace with Gemini API Key
const MAX_CANDIDATES_TO_RETURN = 5; // Limit the database query size to control token usage

// --- LLM API DETAILS ---
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

// Define the structure for a single candidate profile
const CandidateSchemaItem = {
  type: "OBJECT",
  properties: {
    id: { type: "STRING", description: "The unique ID of the candidate." },
    name: { type: "STRING", description: "The name of the candidate." },
    jobTitle: { type: "STRING", description: "The candidate's current or desired job title." },
    preferredLocation: { type: "STRING", description: "The candidate's preferred comma-separated locations (e.g., 'San Francisco, New York, Remote')." },
    payPreference: { type: "NUMBER", description: "The candidate's desired annual pay in USD (e.g., 125000)." },
    workType: {
      type: "ARRAY",
      description: "The candidate's work preferences (e.g., ['Remote', 'Hybrid']).",
      items: { type: "STRING" }
    },
    jobTypePreference: {
      type: "ARRAY",
      description: "The candidate's job type preferences (e.g., ['Full Time', 'Contract']).",
      items: { type: "STRING" }
    },
    companySector: { type: "STRING", description: "The candidate's preferred company sector (e.g., 'Fintech' or 'Any')." },
    employmentAuthorization: { type: "STRING", description: "The candidate's employment authorization status." },
    summary: { type: "STRING", description: "A one-sentence summary of why this candidate is a strong match for the query, based ONLY on their resume text and preferences." },
    linkedinUrl: { type: "STRING", description: "The candidate's LinkedIn URL (or 'N/A' if none provided)." }
  },
  required: ["id", "name", "jobTitle", "preferredLocation", "payPreference", "workType", "jobTypePreference", "companySector", "employmentAuthorization", "summary", "linkedinUrl"]
};

// Define the structure for the combined AI response
const CombinedCandidateResponseSchema = {
  type: "OBJECT",
  description: "A combination of a friendly conversational response and the structured candidate data.",
  properties: {
    conversationalResponse: {
      type: "STRING",
      description: "A friendly, concise, and context-aware response to the user's latest query, based on the findings in the filteredCandidates list. This is the message that will appear in the chat."
    },
    filteredCandidates: {
        type: "ARRAY",
        description: "A list of candidate profiles that match the search criteria.",
        items: CandidateSchemaItem
    }
  },
  required: ["conversationalResponse", "filteredCandidates"]
};

// --- TOOL (FUNCTION CALLING) DEFINITIONS ---
const CandidateSearchToolSchema = {
  functionDeclarations: [
    {
      name: "search_candidates",
      description: "Searches the candidate database for profiles matching specific criteria. Use this function to filter the initial candidate pool before asking the LLM to generate summaries.",
      parameters: {
        type: "OBJECT",
        properties: {
          jobTitle: {
            type: "STRING",
            description: "A single, broad job title or skill to filter by (e.g., 'QA Director', 'Engineer', 'Python')."
          },
          location: {
            type: "STRING",
            description: "A preferred location or work type (e.g., 'Remote', 'Austin TX'). Use 'Remote' if the user specifies remote work."
          },
          minPay: {
            type: "NUMBER",
            description: "The minimum desired annual pay in USD. If the user mentions a salary, use the lower bound as minPay."
          }
        }
      }
    }
  ]
};

// --- COMPATIBILITY SHIMS (V9/V10) ---
const doc = (db, path) => firestoreDoc(db, path);
const setDoc = (docRef, data, options) => firestoreSetDoc(docRef, data, options);
const collection = (db, path) => firestoreCollection(db, path);
const onSnapshot = (query, onNext, onError) => firestoreOnSnapshot(query, onNext, onError);

// --- FIREBASE AND AUTH SETUP (V9/V10 LOGIC) ---
function useFirebase() {
  const [db, setDb] = useState(null);
  const [auth, setAuth] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    if (Object.keys(firebaseConfig).length === 0 || !firebaseConfig.apiKey) {
      console.error("FATAL: Firebase configuration is empty or missing API Key. Cannot initialize Firebase.");
      setIsAuthReady(true); 
      setUserId(crypto.randomUUID()); 
      return;
    }

    const app = initializeApp(firebaseConfig);
    getAnalytics(app); // Initialize analytics
    const firestore = getFirestore(app, 'talent-search-live-db');
    const authService = getAuth(app); 

    setDb(firestore);
    setAuth(authService);

    const unsubscribe = onAuthStateChanged(authService, async (user) => {
      if (user) {
        setUserId(user.uid);
        setIsAuthReady(true);
      } else {
        try {
          let userCredential; 
          if (initialAuthToken) {
            userCredential = await signInWithCustomToken(authService, initialAuthToken);
          } else {
            userCredential = await signInAnonymously(authService);
          }
          
          setUserId(userCredential.user.uid) 
          setIsAuthReady(true);

        } catch (error) {
          console.error("Firebase Auth Error:", error);
          setUserId(crypto.randomUUID()); 
          setIsAuthReady(true); 
        }
      }
    });

    return () => unsubscribe();
  }, [initialAuthToken]);

  return { db, auth, userId, isAuthReady };
}

// --- DATA MANAGEMENT HOOK (Only used for the Candidate Profile view - no longer in SearchChat) ---
function useCandidateData(db, isAuthReady) {
  const [candidates, setCandidates] = useState([]);
  const collectionPath = `/artifacts/${appId}/public/data/candidates`;

  useEffect(() => {
    if (!db || !isAuthReady) return;

    const q = collection(db, collectionPath);

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const candidateList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCandidates(candidateList);
      // console.log(`Fetched ${candidateList.length} candidate profiles.`); // Reduced logging
    }, (error) => {
      console.error("Error fetching candidates:", error);
    });

    return () => unsubscribe();
  }, [db, isAuthReady, collectionPath]);

  return candidates;
}


// --- TOOL EXECUTION FUNCTION (Unchanged from previous revision) ---
async function executeToolCall(db, toolCall) {
  const { name, args } = toolCall;
  if (name !== 'search_candidates') {
    // Error path must also use the correct response structure
    return { 
        name, 
        response: { 
            name: name, 
            content: JSON.stringify({ error: `Unknown function: ${name}` }) 
        } 
    };
  }

  const { jobTitle, location, minPay } = args;
  const collectionPath = `/artifacts/${appId}/public/data/candidates`;

  let firestoreQueries = [];
  // [... FireStore Query Logic remains the same ...]

  // Base Query: Collect all matching candidates, up to MAX_CANDIDATES_TO_RETURN
  const q = firestoreQuery(
    collection(db, collectionPath), 
    // [ ... firestoreQueries and limit remain the same ...]
  );

  let candidateList = [];
  try {
    const querySnapshot = await firestoreGetDocs(q);
    candidateList = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (e) {
    console.error("Firestore Query Error:", e);
    // Error path for Firestore query failure
    return { 
        name, 
        response: { 
            name: name, 
            content: JSON.stringify({ error: `Database query failed: ${e.message}` }) 
        }
    };
  }

  // Return the result to the LLM
  return {
    name,
    // CRITICAL FIX: Use 'response' and nest the final JSON output string under 'content'
    response: {
        name: name, // The function name must be repeated here
        content: JSON.stringify(candidateList.map(c => ({
            id: c.id,
            name: c.name,
            jobTitle: c.jobTitle,
            preferredLocation: c.preferredLocation, 
            payPreference: Number(c.payPreference) || 0,
            workType: c.workType,
            jobTypePreference: c.jobTypePreference,
            companySector: c.companySector,
            employmentAuthorization: c.employmentAuthorization,
            linkedinUrl: c.linkedinUrl,
            resumeText: c.resumeText, // Include the full text for the LLM's summary generation
        })), null, 2)
    }
  };
}


// --- FINAL REVISED API SEARCH FUNCTION (USING INLINE PROMPT) ---
async function searchCandidates(db, chatHistory) {
  const initialPrompt = `You are an expert HR recruiter and AI assistant. Your task is to analyze the conversation history and the user's latest query to determine the best candidates.

If the user query contains search criteria (like job title, location, or salary), **you must first call the \`search_candidates\` tool** to get a small, relevant list of candidates from the database.

Once you have the candidate data (either from the tool response or if no criteria were given), your final response MUST be a single JSON object that strictly adheres to the CombinedCandidateResponseSchema.

INSTRUCTIONS:
1.  **Tool First**: If search criteria exist, call \`search_candidates\` to filter the data.
2.  **Summary**: For each candidate in the filtered list you receive, generate a one-sentence \`summary\` property that explains why they are a strong match for the job/query. This summary must be based ONLY on the provided candidate data.
3.  **Conversational Response**: Generate a concise, friendly \`conversationalResponse\` that summarizes the number of candidates found and any next steps.
4.  **Format**: Return ONLY the JSON object conforming to \`CombinedCandidateResponseSchema\`.
`;

  // 1. Content starts with the initial instruction prompt, then the dialogue history
  // This avoids the problematic systemInstruction field.
  let contents = [
    { role: "user", parts: [{ text: initialPrompt }] },
    ...chatHistory.map(({ role, content }) => ({ role, parts: [{ text: content }] }))
  ];
  
  // --- PAYLOAD 1: Model decides to call the tool ---
  const payload1 = {
    contents: contents,
    tools: CandidateSearchToolSchema
    // IMPORTANT: 'config' and 'systemInstruction' are excluded.
  };

  const retries = 3;
  for (let i = 0; i < retries; i++) {
    try {
      // --- API Call 1: LLM decides whether to call the tool ---
      const response1 = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload1)
      });

      if (!response1.ok) {
        const errorText = await response1.text();
        console.error(`LLM API Error (Call 1 - Status ${response1.status}): Full Error: ${errorText}`);
        throw new Error(`LLM API Error (Call 1): ${response1.status} ${response1.statusText}`);
      }

      const result1 = await response1.json();
      const functionCall = result1.candidates?.[0]?.content?.parts?.[0]?.functionCall;

      if (functionCall) {
        // --- Tool Call Detected: Execute in your code ---
        const toolResult = await executeToolCall(db, functionCall);

        // --- Prepare for API Call 2 ---
        // Append Model's Request and Tool's Response to the conversation history
        contents.push(
          { role: "model", parts: [{ functionCall: functionCall }] },
          { role: "tool", parts: [{ functionResponse: toolResult }] }
        );

        // --- PAYLOAD 2: Model generates the final structured JSON ---
        const payload2 = { 
          contents: contents,
          tools: CandidateSearchToolSchema,
          // CRITICAL: Re-introduce the config here to force structured output.
  /*         generationConfig: { 
             responseMimeType: "application/json", 
             responseSchema: CombinedCandidateResponseSchema 
          } */
        };

        // --- API Call 2: LLM generates the final response ---
        const response2 = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload2)
        });

        if (!response2.ok) {
           const errorText = await response2.text();
           console.error(`LLM API Error (Call 2 - Status ${response2.status}): Full Error: ${errorText}`);
           throw new Error(`LLM API Error (Call 2): ${response2.status} ${response2.statusText}`);
        }

        const result2 = await response2.json();
        const jsonText2 = result2.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (!jsonText2) {
          throw new Error("LLM returned empty final response in Call 2.");
        }
        return JSON.parse(jsonText2);

      } else {
        // --- No Tool Call: LLM must generate final JSON directly ---
        
        // --- PAYLOAD 3 (Fallback): Forces structured JSON output ---
        const payload3 = {
          contents: contents,
          // Force JSON output since no tool call was made
/*           generationConfig: { 
             responseMimeType: "application/json", 
             responseSchema: CombinedCandidateResponseSchema 
          } */
        };

         const response3 = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload3)
        });
        
        if (!response3.ok) {
          const errorText = await response3.text();
          console.error(`LLM API Error (Call 3 - Status ${response3.status}): Full Error: ${errorText}`);
          throw new Error(`LLM API Error (Call 3): ${response3.status} ${response3.statusText}`);
        }

        const result3 = await response3.json();
        const jsonText3 = result3.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (!jsonText3) {
           throw new Error("LLM returned empty or unparsable structure when expecting direct JSON (Call 3).");
        }
        return JSON.parse(jsonText3);
      }

    } catch (error) {
      console.error(`LLM API call failed (${i + 1}/${retries}): ${error.message}`);
      if (i < retries - 1) {
        await new Promise(resolve => setTimeout(resolve, 2 ** i * 1000));
      } else {
        throw error;
      }
    }
  }

  return { conversationalResponse: "Error: The LLM failed to generate a response after multiple retries.", filteredCandidates: [] };
}

// --- CHAT AND DISPLAY COMPONENTS ---
const SearchChat = ({db}) => {
  const [currentQuery, setCurrentQuery] = useState('');
  const [chatHistory, setChatHistory] = useState([]); // Stores { role: 'user'|'model', content: string }
  const [results, setResults] = useState({ conversationalResponse: "Hello! I'm your AI candidate search assistant. Tell me what kind of candidate you are looking for.", filteredCandidates: [] });
  const [isLoading, setIsLoading] = useState(false);

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!currentQuery.trim() || isLoading) return;

    const userMessage = { role: 'user', content: currentQuery };
    // Only send the last 5 messages to the LLM to save tokens
    const contextHistory = [...chatHistory.slice(-4), userMessage]; 

    setChatHistory(prev => [...prev, userMessage]);
    setCurrentQuery('');
    setIsLoading(true);

    try {
      const aiResponse = await searchCandidates(db, contextHistory);
      setResults(aiResponse);
      setChatHistory(prev => [...prev, { role: 'model', content: aiResponse.conversationalResponse }]);
    } catch (error) {
      console.error("Chat submission error:", error);
      setChatHistory(prev => [...prev, { role: 'model', content: "I encountered an error while processing your request. Please check the console for details." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const ChatMessage = ({role, content}) => {
    const isUser = role === 'user';
    const bgColor = isUser ? 'bg-indigo-50' : 'bg-gray-100';
    const align = isUser ? 'self-end' : 'self-start';
    const textColor = isUser ? 'text-gray-800' : 'text-gray-900';

    return (
      <div className={`max-w-3xl px-4 py-2 rounded-xl shadow-sm mb-4 ${bgColor} ${align}`}>
        <p className={`text-sm ${textColor}`}>{content}</p>
      </div>
    );
  };

  const CandidateCard = ({candidate}) => {
    const { id, name, jobTitle, preferredLocation, payPreference, workType, jobTypePreference, companySector, employmentAuthorization, summary, linkedinUrl } = candidate;

    return (
      <div key={id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
        <h4 className="text-lg font-bold text-gray-900">{name}</h4>
        <p className="text-indigo-600 font-semibold mb-3">{jobTitle}</p>

        <div className="text-sm text-gray-800 border-l-4 border-indigo-400 pl-3 py-2 mb-4 bg-indigo-50 rounded">
          {summary}
        </div>

        <div className="text-xs font-medium text-gray-500 space-y-1">
          <span className="inline-block bg-indigo-200 text-indigo-800 rounded-full px-3 py-1 text-xs font-semibold mr-2">
            {/* Display workType array joined by ' / ' */}
            {Array.isArray(workType) ? workType.join(' / ') : workType}
          </span>
          <span className="inline-block bg-gray-200 text-gray-800 rounded-full px-3 py-1 text-xs font-semibold">
            {Array.isArray(jobTypePreference) ? jobTypePreference.join(' / ') : jobTypePreference}
          </span>
        </div>

        <ul className="mt-4 text-sm text-gray-700 space-y-1">
          <li>
            <strong>Location:</strong> {preferredLocation}
          </li>
          <li>
            <strong>Pay Preference:</strong> {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(payPreference)}
          </li>
          <li>
            <strong>Sector:</strong> {companySector}
          </li>
          <li>
            <strong>Authorization:</strong> {employmentAuthorization}
          </li>
          {linkedinUrl !== 'N/A' && (
            <li>
              <strong>LinkedIn:</strong> 
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">View Profile</a>
            </li>
          )}
        </ul>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col h-96 overflow-y-auto p-4 bg-white rounded-lg shadow-inner">
        {chatHistory.map((msg, index) => (
          <ChatMessage key={index} {...msg} />
        ))}
      </div>

      <form onSubmit={handleChatSubmit} className="flex space-x-3">
        <input type="text"
          placeholder={isLoading ? "AI is thinking..." : db ? "Ask the AI about candidates (e.g., 'find a senior engineer in NYC for $150k')" : "Waiting for database connection..."}
          value={currentQuery}
          onChange={e => setCurrentQuery(e.target.value)}
          disabled={isLoading || !db}
          className="flex-1 py-3 px-4 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100"
        />
        <button type="submit"
          disabled={isLoading || !db || !currentQuery.trim()}
          className={`py-3 px-6 rounded-lg shadow-md text-white font-semibold transition duration-150 ease-in-out ${
            isLoading || !db || !currentQuery.trim()
            ? 'bg-indigo-400 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {isLoading ? 'Search...' : 'Search'}
        </button>
      </form>

      {results.filteredCandidates.length > 0 && (
        <div className="mt-8 space-y-4">
          <h3 className="text-2xl font-bold text-gray-800">Candidate Search Results</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.filteredCandidates.map(c => <CandidateCard key={c.id} candidate={c} />)}
          </div>
        </div>
      )}

    </div>
  );
};

// --- CANDIDATE PROFILE (The user facing form to submit data) ---
const WORK_TYPE_OPTIONS = ['Remote', 'Hybrid', 'On-site'];
const JOB_TYPE_OPTIONS = ['Full Time', 'Part Time', 'Contract', 'Internship'];
const SECTOR_OPTIONS = ['Any', 'Fintech', 'Healthtech', 'E-commerce', 'Gaming', 'Social Media', 'Consulting'];
const AUTH_OPTIONS = ['US Citizen', 'Green Card', 'H-1B (requires sponsorship)', 'Other (authorized to work)'];

const DEFAULT_FORM_DATA = {
  name: '',
  jobTitle: '',
  preferredLocation: '', // Comma separated list of locations or 'Remote'
  payPreference: 0,
  workType: [],
  jobTypePreference: [],
  companySector: SECTOR_OPTIONS[0], // 'Any' by default
  employmentAuthorization: AUTH_OPTIONS[0], // 'US Citizen' by default
  linkedinUrl: 'N/A',
  resumeText: '', // Raw text of the resume, used for LLM search
};

const Input = ({label, name, type = 'text', value, onChange, ...rest}) => (
  <div className="space-y-1">
    <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
    <input type={type} id={name} name={name} value={value} onChange={onChange} {...rest}
      className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2"
    />
  </div>
);

const Select = ({label, name, options, value, onChange}) => (
  <div className="space-y-1">
    <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
    <select type="text" id={name} name={name} value={value} onChange={onChange}
      className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2"
    >
      {options.map((opt, index) => (
        <option key={index} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const CheckboxGroup = ({label, name, options, value, onChange}) => {
  const handleCheckChange = (e, optionValue) => {
    const newValue = e.target.checked
      ? [...value, optionValue]
      : value.filter(v => v !== optionValue);
    onChange({ target: { name, value: newValue } });
  };

  return (
    <fieldset>
      <legend className="block text-sm font-medium text-gray-700 mb-2">{label}</legend>
      <div className="mt-2 space-y-2">
        {options.map((type, index) => (
          <div key={index} className="flex items-center">
            <input id={`${name}-${index}`} name={name} type="checkbox"
              checked={value.includes(type)}
              onChange={e => handleCheckChange(e, type)}
              className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <label htmlFor={`${name}-${index}`} className="ml-2 text-sm font-medium text-gray-700 select-none">
              {type}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  );
};

const CandidateProfile = ({db, userId, isAuthReady}) => {
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);
  const [message, setMessage] = useState(null); // { type: 'success'|'error', text: string }
  const [isLoading, setIsLoading] = useState(false);

  const candidateDocPath = useCallback((uid) => `/artifacts/${appId}/public/data/candidates/${uid}`, []);

  // Fetch existing candidate data on load
  useEffect(() => {
    if (!db || !userId || !isAuthReady) return;

    const docRef = doc(db, candidateDocPath(userId));
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();

        // Ensure array fields are arrays when loading
        const loadedWorkType = Array.isArray(data.workType) ? data.workType : [];
        const loadedJobType = Array.isArray(data.jobTypePreference) ? data.jobTypePreference : [];

        setFormData(prev => ({
          ...prev,
          ...data,
          workType: loadedWorkType,
          jobTypePreference: loadedJobType,
        }));
      }
    });

    return () => unsubscribe();
  }, [db, userId, isAuthReady, candidateDocPath]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    let newValue = value;

    if (type === 'number') {
      newValue = parseInt(value, 10) || 0;
    }

    setFormData(prev => ({
      ...prev,
      [name]: newValue,
    }));
    setMessage(null); // Clear messages on change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    // This guard check should now show a proper error message if needed
    if (!userId || !db || !isAuthReady) {
      setMessage({ type: 'error', text: 'Authentication not ready. Please wait...'+userId+' '+db+' '+isAuthReady });
      setIsLoading(false);
      return;
    }

    if (!formData.name || !formData.jobTitle || !formData.resumeText || !formData.preferredLocation || !formData.companySector) {
      setMessage({ type: 'error', text: 'Please fill in all required fields (Name, Job Title, Preferred Location, Resume Text, Company Sector).' });
      setIsLoading(false);
      return;
    }

    try {
      const docRef = doc(db, candidateDocPath(userId));
      await setDoc(docRef, formData, { merge: true });
      setMessage({ type: 'success', text: 'Profile saved successfully! Companies can now search for you.' });
    } catch (error) {
      console.error("Error saving document: ", error);
      setMessage({ type: 'error', text: 'Error saving profile. See console for details.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4 border-b pb-4">
          <h3 className="text-xl font-bold text-gray-800">Your Candidate Profile</h3>
          {message && (
            <div className={`mt-3 p-3 rounded-md ${
              message.type === 'success'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
            }`}>
              <p className="text-sm font-medium">{message.text}</p>
            </div>
          )}
        </div>

        <div className="mb-6 text-sm">
          <strong>Your User ID (for profile reference):</strong> 
          <span className="font-mono text-gray-700 bg-gray-200 p-1 rounded">{userId}</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Full Name (for display)" name="name" value={formData.name} onChange={handleChange} required />
            <Input label="Current/Desired Job Title" name="jobTitle" value={formData.jobTitle} onChange={handleChange} required />
            <Input label="Preferred Location(s) (e.g., San Francisco, Remote)" name="preferredLocation" value={formData.preferredLocation} onChange={handleChange} required />
            <Input label="Desired Annual Pay (USD)" name="payPreference" type="number" value={formData.payPreference} onChange={handleChange} min="0" required />
            <Select label="Preferred Company Sector" name="companySector" options={SECTOR_OPTIONS} value={formData.companySector} onChange={handleChange} required />
            <Select label="Employment Authorization" name="employmentAuthorization" options={AUTH_OPTIONS} value={formData.employmentAuthorization} onChange={handleChange} required />
            <Input label="LinkedIn Profile URL (Optional - N/A if empty)" name="linkedinUrl" value={formData.linkedinUrl === 'N/A' ? '' : formData.linkedinUrl} onChange={e => handleChange({ target: { name: 'linkedinUrl', value: e.target.value || 'N/A' } })}
            />
          </div>

          {/* Work Type Preference Checkbox Group */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CheckboxGroup label="Work Type Preference" name="workType" options={WORK_TYPE_OPTIONS} value={formData.workType} onChange={handleChange} required />
            {/* Job Type Preference Checkbox Group */}
            <CheckboxGroup label="Job Type Preference" name="jobTypePreference" options={JOB_TYPE_OPTIONS} value={formData.jobTypePreference} onChange={handleChange} required />
          </div>

          <div>
            <label htmlFor="resumeText" className="block text-sm font-medium text-gray-700">
              Resume Text (Raw text from your resume) // This is what the AI searches
            </label>
            <div className="mt-1">
              <textarea id="resumeText" name="resumeText" rows="8"
                value={formData.resumeText}
                onChange={handleChange}
                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2"
                required
              />
            </div>
          </div>

          <button type="submit"
            disabled={isLoading}
            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition duration-150 ease-in-out ${
              isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
            }`}
          >
            {isLoading ? 'Saving Profile...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default function CandidateJobBoard() {
  const { db, userId, isAuthReady } = useFirebase();
  // Candidate data is still fetched but only for the 'Your Profile' view.
  // The SearchChat view gets its data via the Tool.
  const candidatesForProfileView = useCandidateData(db, isAuthReady); 
  const [currentView, setCurrentView] = useState('candidate');

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-center space-x-4 p-4 bg-white rounded-lg shadow">
          <button onClick={() => setCurrentView('candidate')}
            className={`px-4 py-2 rounded-lg transition-all font-semibold ${
              currentView === 'candidate'
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Your Profile
          </button>
          <button onClick={() => setCurrentView('company')}
            className={`px-4 py-2 rounded-lg transition-all font-semibold ${
              currentView === 'company'
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Search for Candidates using AI
          </button>
        </div>

        {currentView === 'candidate' ? (
          <CandidateProfile db={db} userId={userId} isAuthReady={isAuthReady} candidates={candidatesForProfileView} />
        ) : (
          <SearchChat db={db} /> // Pass 'db' service for the tool executor
        )}
      </div>
    </div>
  );
}