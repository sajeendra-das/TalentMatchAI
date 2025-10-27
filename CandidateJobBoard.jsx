{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red183\green111\blue247;\red255\green255\blue255;\red202\green202\blue202;
\red54\green192\blue160;\red212\green212\blue212;\red113\green192\blue131;\red109\green115\blue120;\red246\green124\blue48;
}
{\*\expandedcolortbl;;\cssrgb\c77255\c54118\c97647;\cssrgb\c100000\c100000\c100000;\cssrgb\c83137\c83137\c83137;
\cssrgb\c23922\c78824\c69020;\cssrgb\c86275\c86275\c86275;\cssrgb\c50588\c78824\c58431;\cssrgb\c50196\c52549\c54510;\cssrgb\c98039\c56471\c24314;
}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  useState\cf6 \strokec6 ,\cf4 \strokec4  useEffect\cf6 \strokec6 ,\cf4 \strokec4  useCallback \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  initializeApp \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'firebase/app'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  getAuth\cf6 \strokec6 ,\cf4 \strokec4  signInAnonymously\cf6 \strokec6 ,\cf4 \strokec4  signInWithCustomToken\cf6 \strokec6 ,\cf4 \strokec4  onAuthStateChanged \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'firebase/auth'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  getFirestore\cf6 \strokec6 ,\cf4 \strokec4  doc\cf6 \strokec6 ,\cf4 \strokec4  setDoc\cf6 \strokec6 ,\cf4 \strokec4  collection\cf6 \strokec6 ,\cf4 \strokec4  onSnapshot \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'firebase/firestore'\cf6 \strokec6 ;\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // --- CONFIGURATION ---\cf4 \strokec4 \
\cf8 \strokec8 // These global variables are provided by the canvas environment.\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  appId \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 typeof\cf4 \strokec4  __app_id \cf6 \strokec6 !==\cf4 \strokec4  \cf7 \strokec7 'undefined'\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  __app_id \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'default-app-id'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 const\cf4 \strokec4  firebaseConfig \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 typeof\cf4 \strokec4  __firebase_config \cf6 \strokec6 !==\cf4 \strokec4  \cf7 \strokec7 'undefined'\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 parse\cf6 \strokec6 (\cf4 \strokec4 __firebase_config\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\};\cf4 \strokec4 \
\cf2 \strokec2 const\cf4 \strokec4  initialAuthToken \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 typeof\cf4 \strokec4  __initial_auth_token \cf6 \strokec6 !==\cf4 \strokec4  \cf7 \strokec7 'undefined'\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  __initial_auth_token \cf6 \strokec6 :\cf4 \strokec4  \cf2 \strokec2 null\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 API_KEY\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 ""\cf6 \strokec6 ;\cf4 \strokec4  \cf8 \strokec8 // Keep as empty string; provided by runtime\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // --- LLM API DETAILS ---\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 API_URL\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=\cf6 \strokec6 $\{\cf5 \strokec5 API_KEY\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 ;\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // Define the structure for a single candidate profile\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 CandidateSchemaItem\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "OBJECT"\cf6 \strokec6 ,\cf4 \strokec4 \
  properties\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    id\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf6 \strokec6 ,\cf4 \strokec4  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The unique ID of the candidate."\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
    name\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf6 \strokec6 ,\cf4 \strokec4  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The name of the candidate."\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
    jobTitle\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf6 \strokec6 ,\cf4 \strokec4  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The candidate's current or desired job title."\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
    preferredLocation\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf6 \strokec6 ,\cf4 \strokec4  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The candidate's preferred comma-separated locations (e.g., 'San Francisco, New York, Remote')."\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
    payPreference\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "NUMBER"\cf6 \strokec6 ,\cf4 \strokec4  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The candidate's desired annual pay in USD (e.g., 125000)."\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
    workType\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \
      \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "ARRAY"\cf6 \strokec6 ,\cf4 \strokec4  \
      items\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
      description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The candidate's work preferences (e.g., ['Remote', 'Hybrid'])."\cf4 \strokec4  \
    \cf6 \strokec6 \},\cf4 \strokec4 \
    jobTypePreference\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \
      \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "ARRAY"\cf6 \strokec6 ,\cf4 \strokec4  \
      items\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
      description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The candidate's job type preferences (e.g., ['Full Time', 'Contract'])."\cf4 \strokec4  \
    \cf6 \strokec6 \},\cf4 \strokec4 \
    companySector\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf6 \strokec6 ,\cf4 \strokec4  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The candidate's preferred company sector (e.g., 'Fintech' or 'Any')."\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
    employmentAuthorization\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf6 \strokec6 ,\cf4 \strokec4  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The candidate's employment authorization status."\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
    summary\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf6 \strokec6 ,\cf4 \strokec4  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "A one-sentence summary of why this candidate is a strong match for the query, based ONLY on their resume text and preferences."\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
    linkedinUrl\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf6 \strokec6 ,\cf4 \strokec4  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The candidate's LinkedIn URL (or 'N/A' if none provided)."\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4 \
  required\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 "id"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "name"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "jobTitle"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "preferredLocation"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "payPreference"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "workType"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "jobTypePreference"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "companySector"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "employmentAuthorization"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "summary"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "linkedinUrl"\cf6 \strokec6 ]\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // Define the structure for the combined AI response (The main change)\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 CombinedCandidateResponseSchema\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "OBJECT"\cf6 \strokec6 ,\cf4 \strokec4 \
  description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "A combination of a friendly conversational response and the structured candidate data."\cf6 \strokec6 ,\cf4 \strokec4 \
  properties\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    conversationalResponse\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "STRING"\cf6 \strokec6 ,\cf4 \strokec4 \
      description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "A friendly, concise, and context-aware response to the user's latest query, based on the findings in the filteredCandidates list. This is the message that will appear in the chat."\cf4 \strokec4 \
    \cf6 \strokec6 \},\cf4 \strokec4 \
    filteredCandidates\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "ARRAY"\cf6 \strokec6 ,\cf4 \strokec4 \
        description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "A list of candidate profiles that match the search criteria."\cf6 \strokec6 ,\cf4 \strokec4 \
        items\cf6 \strokec6 :\cf4 \strokec4  \cf5 \strokec5 CandidateSchemaItem\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4 \
  required\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 "conversationalResponse"\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 "filteredCandidates"\cf6 \strokec6 ]\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // --- FIREBASE AND AUTH SETUP ---\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 function\cf4 \strokec4  useFirebase\cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 db\cf6 \strokec6 ,\cf4 \strokec4  setDb\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 auth\cf6 \strokec6 ,\cf4 \strokec4  setAuth\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 userId\cf6 \strokec6 ,\cf4 \strokec4  setUserId\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 isAuthReady\cf6 \strokec6 ,\cf4 \strokec4  setIsAuthReady\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 false\cf6 \strokec6 );\cf4 \strokec4 \
\
  useEffect\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf5 \strokec5 Object\cf6 \strokec6 .\cf4 \strokec4 keys\cf6 \strokec6 (\cf4 \strokec4 firebaseConfig\cf6 \strokec6 ).\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 )\cf4 \strokec4  \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
\
    \cf2 \strokec2 const\cf4 \strokec4  app \cf6 \strokec6 =\cf4 \strokec4  initializeApp\cf6 \strokec6 (\cf4 \strokec4 firebaseConfig\cf6 \strokec6 );\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  firestore \cf6 \strokec6 =\cf4 \strokec4  getFirestore\cf6 \strokec6 (\cf4 \strokec4 app\cf6 \strokec6 );\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  authService \cf6 \strokec6 =\cf4 \strokec4  getAuth\cf6 \strokec6 (\cf4 \strokec4 app\cf6 \strokec6 );\cf4 \strokec4 \
\
    setDb\cf6 \strokec6 (\cf4 \strokec4 firestore\cf6 \strokec6 );\cf4 \strokec4 \
    setAuth\cf6 \strokec6 (\cf4 \strokec4 authService\cf6 \strokec6 );\cf4 \strokec4 \
\
    \cf2 \strokec2 const\cf4 \strokec4  unsubscribe \cf6 \strokec6 =\cf4 \strokec4  onAuthStateChanged\cf6 \strokec6 (\cf4 \strokec4 authService\cf6 \strokec6 ,\cf4 \strokec4  \cf2 \strokec2 async\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 user\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 user\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        setUserId\cf6 \strokec6 (\cf4 \strokec4 user\cf6 \strokec6 .\cf4 \strokec4 uid\cf6 \strokec6 );\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 else\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        \cf8 \strokec8 // Sign in anonymously if no token is available\cf4 \strokec4 \
        \cf2 \strokec2 try\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
          \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 initialAuthToken\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
            \cf2 \strokec2 const\cf4 \strokec4  userCredential \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  signInWithCustomToken\cf6 \strokec6 (\cf4 \strokec4 authService\cf6 \strokec6 ,\cf4 \strokec4  initialAuthToken\cf6 \strokec6 );\cf4 \strokec4 \
            setUserId\cf6 \strokec6 (\cf4 \strokec4 userCredential\cf6 \strokec6 .\cf4 \strokec4 user\cf6 \strokec6 .\cf4 \strokec4 uid\cf6 \strokec6 );\cf4 \strokec4 \
          \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 else\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
            \cf2 \strokec2 const\cf4 \strokec4  userCredential \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  signInAnonymously\cf6 \strokec6 (\cf4 \strokec4 authService\cf6 \strokec6 );\cf4 \strokec4 \
            setUserId\cf6 \strokec6 (\cf4 \strokec4 userCredential\cf6 \strokec6 .\cf4 \strokec4 user\cf6 \strokec6 .\cf4 \strokec4 uid\cf6 \strokec6 );\cf4 \strokec4 \
          \cf6 \strokec6 \}\cf4 \strokec4 \
        \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 catch\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 error\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
          console\cf6 \strokec6 .\cf4 \strokec4 error\cf6 \strokec6 (\cf7 \strokec7 "Firebase Auth Error:"\cf6 \strokec6 ,\cf4 \strokec4  error\cf6 \strokec6 );\cf4 \strokec4 \
          setUserId\cf6 \strokec6 (\cf4 \strokec4 crypto\cf6 \strokec6 .\cf4 \strokec4 randomUUID\cf6 \strokec6 ());\cf4 \strokec4  \cf8 \strokec8 // Fallback to a random ID\cf4 \strokec4 \
        \cf6 \strokec6 \}\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4 \
      setIsAuthReady\cf6 \strokec6 (\cf2 \strokec2 true\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
\
    \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  unsubscribe\cf6 \strokec6 ();\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 initialAuthToken\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  db\cf6 \strokec6 ,\cf4 \strokec4  auth\cf6 \strokec6 ,\cf4 \strokec4  userId\cf6 \strokec6 ,\cf4 \strokec4  isAuthReady \cf6 \strokec6 \};\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 \}\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // --- DATA MANAGEMENT HOOK ---\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 function\cf4 \strokec4  useCandidateData\cf6 \strokec6 (\cf4 \strokec4 db\cf6 \strokec6 ,\cf4 \strokec4  isAuthReady\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 candidates\cf6 \strokec6 ,\cf4 \strokec4  setCandidates\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 ([]);\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  collectionPath \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 `/artifacts/\cf6 \strokec6 $\{\cf4 \strokec4 appId\cf6 \strokec6 \}\cf7 \strokec7 /public/data/candidates`\cf6 \strokec6 ;\cf4 \strokec4 \
\
  useEffect\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 db \cf6 \strokec6 ||\cf4 \strokec4  \cf6 \strokec6 !\cf4 \strokec4 isAuthReady\cf6 \strokec6 )\cf4 \strokec4  \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
\
    \cf8 \strokec8 // Listen to the public candidates collection\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  q \cf6 \strokec6 =\cf4 \strokec4  collection\cf6 \strokec6 (\cf4 \strokec4 db\cf6 \strokec6 ,\cf4 \strokec4  collectionPath\cf6 \strokec6 );\cf4 \strokec4 \
\
    \cf2 \strokec2 const\cf4 \strokec4  unsubscribe \cf6 \strokec6 =\cf4 \strokec4  onSnapshot\cf6 \strokec6 (\cf4 \strokec4 q\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 snapshot\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf2 \strokec2 const\cf4 \strokec4  candidateList \cf6 \strokec6 =\cf4 \strokec4  snapshot\cf6 \strokec6 .\cf4 \strokec4 docs\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 doc \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4 \
        id\cf6 \strokec6 :\cf4 \strokec4  doc\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 ,\cf4 \strokec4 \
        \cf6 \strokec6 ...\cf4 \strokec4 doc\cf6 \strokec6 .\cf4 \strokec4 data\cf6 \strokec6 ()\cf4 \strokec4 \
      \cf6 \strokec6 \}));\cf4 \strokec4 \
      setCandidates\cf6 \strokec6 (\cf4 \strokec4 candidateList\cf6 \strokec6 );\cf4 \strokec4 \
      console\cf6 \strokec6 .\cf4 \strokec4 log\cf6 \strokec6 (\cf7 \strokec7 `Fetched \cf6 \strokec6 $\{\cf4 \strokec4 candidateList\cf6 \strokec6 .\cf4 \strokec4 length\cf6 \strokec6 \}\cf7 \strokec7  candidate profiles.`\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 error\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      console\cf6 \strokec6 .\cf4 \strokec4 error\cf6 \strokec6 (\cf7 \strokec7 "Error fetching candidates:"\cf6 \strokec6 ,\cf4 \strokec4  error\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
\
    \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  unsubscribe\cf6 \strokec6 ();\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 db\cf6 \strokec6 ,\cf4 \strokec4  isAuthReady\cf6 \strokec6 ,\cf4 \strokec4  collectionPath\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  candidates\cf6 \strokec6 ;\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 \}\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // --- API SEARCH FUNCTION (MODIFIED FOR CONVERSATION) ---\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 async\cf4 \strokec4  \cf2 \strokec2 function\cf4 \strokec4  searchCandidates\cf6 \strokec6 (\cf4 \strokec4 chatHistory\cf6 \strokec6 ,\cf4 \strokec4  candidates\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 candidates\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 )\cf4 \strokec4  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  conversationalResponse\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "The candidate database is currently empty. Please ask candidates to submit profiles."\cf6 \strokec6 ,\cf4 \strokec4  filteredCandidates\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 []\cf4 \strokec4  \cf6 \strokec6 \};\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  candidateDataForLLM \cf6 \strokec6 =\cf4 \strokec4  candidates\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 c \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4 \
    id\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 ,\cf4 \strokec4 \
    name\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 ,\cf4 \strokec4 \
    jobTitle\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 jobTitle\cf6 \strokec6 ,\cf4 \strokec4 \
    preferredLocation\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 preferredLocation\cf6 \strokec6 ,\cf4 \strokec4  \
    payPreference\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 payPreference\cf6 \strokec6 ,\cf4 \strokec4 \
    workType\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 workType\cf6 \strokec6 ,\cf4 \strokec4 \
    jobTypePreference\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 jobTypePreference\cf6 \strokec6 ,\cf4 \strokec4 \
    companySector\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 companySector\cf6 \strokec6 ,\cf4 \strokec4 \
    employmentAuthorization\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 employmentAuthorization\cf6 \strokec6 ,\cf4 \strokec4 \
    linkedinUrl\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 linkedinUrl\cf6 \strokec6 ,\cf4 \strokec4 \
    resumeText\cf6 \strokec6 :\cf4 \strokec4  c\cf6 \strokec6 .\cf4 \strokec4 resumeText\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf6 \strokec6 \}));\cf4 \strokec4 \
  \
  \cf8 \strokec8 // Format the chat history clearly for the LLM\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  conversationString \cf6 \strokec6 =\cf4 \strokec4  chatHistory\
    \cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 m \cf6 \strokec6 =>\cf4 \strokec4  \cf7 \strokec7 `\cf6 \strokec6 $\{\cf4 \strokec4 m\cf6 \strokec6 .\cf4 \strokec4 role\cf6 \strokec6 .\cf4 \strokec4 toUpperCase\cf6 \strokec6 ()\}\cf7 \strokec7 : \cf6 \strokec6 $\{\cf4 \strokec4 m\cf6 \strokec6 .\cf4 \strokec4 content\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 )\cf4 \strokec4 \
    \cf6 \strokec6 .\cf4 \strokec4 join\cf6 \strokec6 (\cf7 \strokec7 '\\n'\cf6 \strokec6 );\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  systemInstruction \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 `\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf7 \strokec7     You are a professional Talent Scout. Your task is to analyze the provided JSON list of candidate profiles and match them against the user's recruitment query.\cf4 \strokec4 \
\cf7 \strokec7     \cf4 \strokec4 \
\cf7 \strokec7     CRITICAL CONSTRAINT: Your knowledge base is STRICTLY LIMITED to the provided candidate profiles (resumeText and other metadata). You MUST NOT use external search tools.\cf4 \strokec4 \
\cf7 \strokec7     \cf4 \strokec4 \
\cf7 \strokec7     1. Filter the list to find the top 5 most relevant candidates for the query. You must consider ALL constraints and preferences mentioned in the FULL 'Conversation History' below (pay, location, sector, work type, job type, employment authorization, and resume text). Subsequent queries refine the filter.\cf4 \strokec4 \
\cf7 \strokec7     2. For each matched candidate, generate a brief 'summary' explaining why they are a fit, based ONLY on their resumeText and preferences.\cf4 \strokec4 \
\cf7 \strokec7     3. The FINAL output of this function MUST ALWAYS be a JSON object that strictly adheres to the provided CombinedCandidateResponseSchema.\cf4 \strokec4 \
\cf7 \strokec7     4. You MUST generate a 'conversationalResponse' that is friendly, concise, and specifically addresses the user's latest query, confirming the filter applied or explaining why the search changed (e.g., "I've applied the filter for US Citizens and found 3 matches," or "Filtering for only US Citizens reduced the list to zero. What would you like to broaden?").\cf4 \strokec4 \
\cf7 \strokec7   `\cf6 \strokec6 ;\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  userQuery \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 `\cf4 \strokec4 \
\cf7 \strokec7     Candidate Data Pool (JSON format, use this for your analysis):\cf4 \strokec4 \
\cf7 \strokec7     \cf6 \strokec6 $\{\cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 stringify\cf6 \strokec6 (\cf4 \strokec4 candidateDataForLLM\cf6 \strokec6 ,\cf4 \strokec4  \cf2 \strokec2 null\cf6 \strokec6 ,\cf4 \strokec4  \cf9 \strokec9 2\cf6 \strokec6 )\}\cf4 \strokec4 \
\cf7 \strokec7     \cf4 \strokec4 \
\cf7 \strokec7     Conversation History (use this for current and cumulative filtering):\cf4 \strokec4 \
\cf7 \strokec7     \cf6 \strokec6 $\{\cf4 \strokec4 conversationString\cf6 \strokec6 \}\cf4 \strokec4 \
\cf7 \strokec7     \cf4 \strokec4 \
\cf7 \strokec7     Based on the FULL conversation history, refine the search on the data pool and output the result as a JSON object adhering to the CombinedCandidateResponseSchema.\cf4 \strokec4 \
\cf7 \strokec7   `\cf6 \strokec6 ;\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  payload \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    contents\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\{\cf4 \strokec4  parts\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\{\cf4 \strokec4  text\cf6 \strokec6 :\cf4 \strokec4  userQuery \cf6 \strokec6 \}]\cf4 \strokec4  \cf6 \strokec6 \}],\cf4 \strokec4 \
    systemInstruction\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  parts\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\{\cf4 \strokec4  text\cf6 \strokec6 :\cf4 \strokec4  systemInstruction \cf6 \strokec6 \}]\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
    generationConfig\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      responseMimeType\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "application/json"\cf6 \strokec6 ,\cf4 \strokec4 \
      responseSchema\cf6 \strokec6 :\cf4 \strokec4  \cf5 \strokec5 CombinedCandidateResponseSchema\cf4 \strokec4 \
    \cf6 \strokec6 \},\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
\
  \cf2 \strokec2 try\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  response \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  fetchWithRetry\cf6 \strokec6 (\cf5 \strokec5 API_URL\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      method\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'POST'\cf6 \strokec6 ,\cf4 \strokec4 \
      headers\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf7 \strokec7 'Content-Type'\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'application/json'\cf4 \strokec4  \cf6 \strokec6 \},\cf4 \strokec4 \
      body\cf6 \strokec6 :\cf4 \strokec4  \cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 stringify\cf6 \strokec6 (\cf4 \strokec4 payload\cf6 \strokec6 )\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
\
    \cf2 \strokec2 const\cf4 \strokec4  result \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  response\cf6 \strokec6 .\cf4 \strokec4 json\cf6 \strokec6 ();\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  jsonText \cf6 \strokec6 =\cf4 \strokec4  result\cf6 \strokec6 .\cf4 \strokec4 candidates\cf6 \strokec6 ?.[\cf9 \strokec9 0\cf6 \strokec6 ]?.\cf4 \strokec4 content\cf6 \strokec6 ?.\cf4 \strokec4 parts\cf6 \strokec6 ?.[\cf9 \strokec9 0\cf6 \strokec6 ]?.\cf4 \strokec4 text\cf6 \strokec6 ;\cf4 \strokec4 \
\
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 jsonText\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        \cf2 \strokec2 throw\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Error\cf6 \strokec6 (\cf7 \strokec7 "AI response format was incorrect or empty."\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
\
    \cf2 \strokec2 const\cf4 \strokec4  parsedJson \cf6 \strokec6 =\cf4 \strokec4  \cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 parse\cf6 \strokec6 (\cf4 \strokec4 jsonText\cf6 \strokec6 );\cf4 \strokec4 \
    \
    \cf8 \strokec8 // Ensure both required fields exist and return them\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 parsedJson\cf6 \strokec6 .\cf4 \strokec4 conversationalResponse \cf6 \strokec6 &&\cf4 \strokec4  \cf5 \strokec5 Array\cf6 \strokec6 .\cf4 \strokec4 isArray\cf6 \strokec6 (\cf4 \strokec4 parsedJson\cf6 \strokec6 .\cf4 \strokec4 filteredCandidates\cf6 \strokec6 ))\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        \cf2 \strokec2 return\cf4 \strokec4  parsedJson\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
    \
    \cf2 \strokec2 throw\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Error\cf6 \strokec6 (\cf7 \strokec7 "AI response did not match the expected structure."\cf6 \strokec6 );\cf4 \strokec4 \
\
  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 catch\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 error\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    console\cf6 \strokec6 .\cf4 \strokec4 error\cf6 \strokec6 (\cf7 \strokec7 "AI Search Error:"\cf6 \strokec6 ,\cf4 \strokec4  error\cf6 \strokec6 );\cf4 \strokec4 \
    \cf8 \strokec8 // Note: Returning an error placeholder structure\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \
        conversationalResponse\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'I encountered a technical error during search. Check the console for details.'\cf6 \strokec6 ,\cf4 \strokec4  \
        filteredCandidates\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\{\cf4 \strokec4 id\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'error'\cf6 \strokec6 ,\cf4 \strokec4  name\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'AI Search Failed'\cf6 \strokec6 ,\cf4 \strokec4  summary\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Could not process the request. Check console for details.'\cf6 \strokec6 ,\cf4 \strokec4  jobTitle\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4  preferredLocation\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4  payPreference\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  workType\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [],\cf4 \strokec4  jobTypePreference\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [],\cf4 \strokec4  companySector\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4  employmentAuthorization\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4  linkedinUrl\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 \}]\cf4 \strokec4 \
    \cf6 \strokec6 \};\cf4 \strokec4 \
  \cf6 \strokec6 \}\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 \}\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // Simple retry logic for fetch calls\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  fetchWithRetry \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 async\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 url\cf6 \strokec6 ,\cf4 \strokec4  options\cf6 \strokec6 ,\cf4 \strokec4  retries \cf6 \strokec6 =\cf4 \strokec4  \cf9 \strokec9 3\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 for\cf4 \strokec4  \cf6 \strokec6 (\cf2 \strokec2 let\cf4 \strokec4  i \cf6 \strokec6 =\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ;\cf4 \strokec4  i \cf6 \strokec6 <\cf4 \strokec4  retries\cf6 \strokec6 ;\cf4 \strokec4  i\cf6 \strokec6 ++)\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        \cf2 \strokec2 try\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
            \cf2 \strokec2 const\cf4 \strokec4  response \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  fetch\cf6 \strokec6 (\cf4 \strokec4 url\cf6 \strokec6 ,\cf4 \strokec4  options\cf6 \strokec6 );\cf4 \strokec4 \
            \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 response\cf6 \strokec6 .\cf4 \strokec4 ok\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
                \cf8 \strokec8 // If it's a 4xx or 5xx error, it might be recoverable with retry\cf4 \strokec4 \
                \cf2 \strokec2 throw\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Error\cf6 \strokec6 (\cf7 \strokec7 `HTTP error! status: \cf6 \strokec6 $\{\cf4 \strokec4 response\cf6 \strokec6 .\cf4 \strokec4 status\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 );\cf4 \strokec4 \
            \cf6 \strokec6 \}\cf4 \strokec4 \
            \cf2 \strokec2 return\cf4 \strokec4  response\cf6 \strokec6 ;\cf4 \strokec4 \
        \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 catch\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 error\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
            console\cf6 \strokec6 .\cf4 \strokec4 warn\cf6 \strokec6 (\cf7 \strokec7 `Fetch attempt \cf6 \strokec6 $\{\cf4 \strokec4 i \cf6 \strokec6 +\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 \}\cf7 \strokec7  failed: \cf6 \strokec6 $\{\cf4 \strokec4 error\cf6 \strokec6 .\cf4 \strokec4 message\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 );\cf4 \strokec4 \
            \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 i \cf6 \strokec6 <\cf4 \strokec4  retries \cf6 \strokec6 -\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
                \cf2 \strokec2 await\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Promise\cf6 \strokec6 (\cf4 \strokec4 resolve \cf6 \strokec6 =>\cf4 \strokec4  setTimeout\cf6 \strokec6 (\cf4 \strokec4 resolve\cf6 \strokec6 ,\cf4 \strokec4  \cf9 \strokec9 2\cf4 \strokec4  \cf6 \strokec6 **\cf4 \strokec4  i \cf6 \strokec6 *\cf4 \strokec4  \cf9 \strokec9 1000\cf6 \strokec6 ));\cf4 \strokec4  \cf8 \strokec8 // Exponential backoff\cf4 \strokec4 \
            \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 else\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
                \cf2 \strokec2 throw\cf4 \strokec4  error\cf6 \strokec6 ;\cf4 \strokec4  \cf8 \strokec8 // Re-throw the error on the final attempt\cf4 \strokec4 \
            \cf6 \strokec6 \}\cf4 \strokec4 \
        \cf6 \strokec6 \}\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // --- UI COMPONENTS ---\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 Header\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4  currentView\cf6 \strokec6 ,\cf4 \strokec4  setCurrentView \cf6 \strokec6 \})\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
  \cf6 \strokec6 <\cf4 \strokec4 header className\cf6 \strokec6 =\cf7 \strokec7 "bg-white shadow-md rounded-xl p-4 mb-8"\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex justify-between items-center max-w-7xl mx-auto"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 h1 className\cf6 \strokec6 =\cf7 \strokec7 "text-3xl font-bold text-indigo-700"\cf6 \strokec6 >\cf5 \strokec5 Talent\cf4 \strokec4  \cf5 \strokec5 Connect\cf6 \strokec6 </\cf4 \strokec4 h1\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 nav className\cf6 \strokec6 =\cf7 \strokec7 "flex space-x-4"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 button\
          onClick\cf6 \strokec6 =\{()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setCurrentView\cf6 \strokec6 (\cf7 \strokec7 'candidate'\cf6 \strokec6 )\}\cf4 \strokec4 \
          className\cf6 \strokec6 =\{\cf7 \strokec7 `px-4 py-2 rounded-lg transition-all font-semibold \cf6 \strokec6 $\{\cf4 \strokec4 \
            currentView \cf6 \strokec6 ===\cf4 \strokec4  \cf7 \strokec7 'candidate'\cf4 \strokec4 \
              \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'bg-indigo-600 text-white shadow-lg'\cf4 \strokec4 \
              \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'text-gray-600 hover:bg-gray-100'\cf4 \strokec4 \
          \cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4 \
        \cf6 \strokec6 >\cf4 \strokec4 \
          \cf5 \strokec5 Candidate\cf4 \strokec4  \cf5 \strokec5 Profile\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 button\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 button\
          onClick\cf6 \strokec6 =\{()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setCurrentView\cf6 \strokec6 (\cf7 \strokec7 'company'\cf6 \strokec6 )\}\cf4 \strokec4 \
          className\cf6 \strokec6 =\{\cf7 \strokec7 `px-4 py-2 rounded-lg transition-all font-semibold \cf6 \strokec6 $\{\cf4 \strokec4 \
            currentView \cf6 \strokec6 ===\cf4 \strokec4  \cf7 \strokec7 'company'\cf4 \strokec4 \
              \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'bg-indigo-600 text-white shadow-lg'\cf4 \strokec4 \
              \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'text-gray-600 hover:bg-gray-100'\cf4 \strokec4 \
          \cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4 \
        \cf6 \strokec6 >\cf4 \strokec4 \
          \cf5 \strokec5 Company\cf4 \strokec4  \cf5 \strokec5 Search\cf4 \strokec4  \cf6 \strokec6 (\cf5 \strokec5 AI\cf4 \strokec4  \cf5 \strokec5 Chat\cf6 \strokec6 )\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 button\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 nav\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
  \cf6 \strokec6 </\cf4 \strokec4 header\cf6 \strokec6 >\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 );\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 CandidateProfile\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4  db\cf6 \strokec6 ,\cf4 \strokec4  userId \cf6 \strokec6 \})\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4  setFormData\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\{\cf4 \strokec4 \
    name\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
    jobTitle\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
    preferredLocation\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4  \cf8 \strokec8 // UPDATED KEY/INITIAL VALUE\cf4 \strokec4 \
    payPreference\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 80000\cf6 \strokec6 ,\cf4 \strokec4 \
    workType\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 'Remote'\cf6 \strokec6 ],\cf4 \strokec4  \
    jobTypePreference\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 'Full Time'\cf6 \strokec6 ],\cf4 \strokec4  \cf8 \strokec8 // NEW FIELD\cf4 \strokec4 \
    companySector\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4  \cf8 \strokec8 // NEW FIELD\cf4 \strokec4 \
    employmentAuthorization\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'US Citizen'\cf6 \strokec6 ,\cf4 \strokec4  \cf8 \strokec8 // NEW FIELD\cf4 \strokec4 \
    linkedinUrl\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
    resumeText\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf6 \strokec6 \});\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 message\cf6 \strokec6 ,\cf4 \strokec4  setMessage\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf7 \strokec7 ''\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 isLoading\cf6 \strokec6 ,\cf4 \strokec4  setIsLoading\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 false\cf6 \strokec6 );\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 WORK_TYPE_OPTIONS\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 'Remote'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Hybrid'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'On-site'\cf6 \strokec6 ];\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 JOB_TYPE_OPTIONS\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 'Full Time'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Part Time'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Contract'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'C2C'\cf6 \strokec6 ];\cf4 \strokec4  \cf8 \strokec8 // NEW\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AUTH_OPTIONS\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 'US Citizen'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Green Card'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'H1B Visa'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'OPT'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Other'\cf6 \strokec6 ];\cf4 \strokec4  \cf8 \strokec8 // NEW\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  collectionPath \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 `/artifacts/\cf6 \strokec6 $\{\cf4 \strokec4 appId\cf6 \strokec6 \}\cf7 \strokec7 /public/data/candidates`\cf6 \strokec6 ;\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  docRef \cf6 \strokec6 =\cf4 \strokec4  db \cf6 \strokec6 &&\cf4 \strokec4  userId \cf6 \strokec6 ?\cf4 \strokec4  doc\cf6 \strokec6 (\cf4 \strokec4 db\cf6 \strokec6 ,\cf4 \strokec4  collectionPath\cf6 \strokec6 ,\cf4 \strokec4  userId\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf2 \strokec2 null\cf6 \strokec6 ;\cf4 \strokec4 \
\
  \cf8 \strokec8 // Load existing data on mount\cf4 \strokec4 \
  useEffect\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 docRef\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf2 \strokec2 const\cf4 \strokec4  unsubscribe \cf6 \strokec6 =\cf4 \strokec4  onSnapshot\cf6 \strokec6 (\cf4 \strokec4 docRef\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 docSnap\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 docSnap\cf6 \strokec6 .\cf4 \strokec4 exists\cf6 \strokec6 ())\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
            \cf2 \strokec2 const\cf4 \strokec4  data \cf6 \strokec6 =\cf4 \strokec4  docSnap\cf6 \strokec6 .\cf4 \strokec4 data\cf6 \strokec6 ();\cf4 \strokec4 \
            \
            \cf8 \strokec8 // Ensure array fields are arrays when loading\cf4 \strokec4 \
            \cf2 \strokec2 const\cf4 \strokec4  loadedWorkType \cf6 \strokec6 =\cf4 \strokec4  \cf5 \strokec5 Array\cf6 \strokec6 .\cf4 \strokec4 isArray\cf6 \strokec6 (\cf4 \strokec4 data\cf6 \strokec6 .\cf4 \strokec4 workType\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  data\cf6 \strokec6 .\cf4 \strokec4 workType \cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 'Remote'\cf6 \strokec6 ];\cf4 \strokec4 \
            \cf2 \strokec2 const\cf4 \strokec4  loadedJobType \cf6 \strokec6 =\cf4 \strokec4  \cf5 \strokec5 Array\cf6 \strokec6 .\cf4 \strokec4 isArray\cf6 \strokec6 (\cf4 \strokec4 data\cf6 \strokec6 .\cf4 \strokec4 jobTypePreference\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  data\cf6 \strokec6 .\cf4 \strokec4 jobTypePreference \cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 'Full Time'\cf6 \strokec6 ];\cf4 \strokec4 \
            \
            setFormData\cf6 \strokec6 (\cf4 \strokec4 prev \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4  \
                \cf6 \strokec6 ...\cf4 \strokec4 prev\cf6 \strokec6 ,\cf4 \strokec4  \
                \cf6 \strokec6 ...\cf4 \strokec4 data\cf6 \strokec6 ,\cf4 \strokec4  \
                workType\cf6 \strokec6 :\cf4 \strokec4  loadedWorkType\cf6 \strokec6 ,\cf4 \strokec4 \
                jobTypePreference\cf6 \strokec6 :\cf4 \strokec4  loadedJobType\cf6 \strokec6 ,\cf4 \strokec4 \
            \cf6 \strokec6 \}));\cf4 \strokec4 \
        \cf6 \strokec6 \}\cf4 \strokec4 \
      \cf6 \strokec6 \});\cf4 \strokec4 \
      \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  unsubscribe\cf6 \strokec6 ();\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 docRef\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  handleChange \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  name\cf6 \strokec6 ,\cf4 \strokec4  value\cf6 \strokec6 ,\cf4 \strokec4  \cf2 \strokec2 type\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 ;\cf4 \strokec4 \
    setFormData\cf6 \strokec6 ((\cf4 \strokec4 prev\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4 \
      \cf6 \strokec6 ...\cf4 \strokec4 prev\cf6 \strokec6 ,\cf4 \strokec4 \
      \cf6 \strokec6 [\cf4 \strokec4 name\cf6 \strokec6 ]:\cf4 \strokec4  \cf2 \strokec2 type\cf4 \strokec4  \cf6 \strokec6 ===\cf4 \strokec4  \cf7 \strokec7 'number'\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf5 \strokec5 Number\cf6 \strokec6 (\cf4 \strokec4 value\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  value\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf6 \strokec6 \}));\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \
  \cf8 \strokec8 // Handler for multiple work type checkboxes\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  handleCheckboxChange \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 ,\cf4 \strokec4  fieldName\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  value\cf6 \strokec6 ,\cf4 \strokec4  checked \cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 ;\cf4 \strokec4 \
    setFormData\cf6 \strokec6 ((\cf4 \strokec4 prev\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf2 \strokec2 const\cf4 \strokec4  currentValues \cf6 \strokec6 =\cf4 \strokec4  prev\cf6 \strokec6 [\cf4 \strokec4 fieldName\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  \cf6 \strokec6 [];\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 checked\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        \cf8 \strokec8 // Add the option if checked and not already present\cf4 \strokec4 \
        \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf6 \strokec6 ...\cf4 \strokec4 prev\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 fieldName\cf6 \strokec6 ]:\cf4 \strokec4  \cf6 \strokec6 [...\cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Set\cf6 \strokec6 ([...\cf4 \strokec4 currentValues\cf6 \strokec6 ,\cf4 \strokec4  value\cf6 \strokec6 ])]\cf4 \strokec4  \cf6 \strokec6 \};\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 else\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        \cf8 \strokec8 // Remove the option if unchecked\cf4 \strokec4 \
        \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf6 \strokec6 ...\cf4 \strokec4 prev\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 fieldName\cf6 \strokec6 ]:\cf4 \strokec4  currentValues\cf6 \strokec6 .\cf4 \strokec4 filter\cf6 \strokec6 (\cf2 \strokec2 type\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf2 \strokec2 type\cf4 \strokec4  \cf6 \strokec6 !==\cf4 \strokec4  value\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \};\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
\
\
  \cf2 \strokec2 const\cf4 \strokec4  handleSubmit \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 async\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    e\cf6 \strokec6 .\cf4 \strokec4 preventDefault\cf6 \strokec6 ();\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 docRef\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      setMessage\cf6 \strokec6 (\{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'error'\cf6 \strokec6 ,\cf4 \strokec4  text\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Authentication not ready. Please wait.'\cf4 \strokec4  \cf6 \strokec6 \});\cf4 \strokec4 \
      \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
\
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 name \cf6 \strokec6 ||\cf4 \strokec4  \cf6 \strokec6 !\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 jobTitle \cf6 \strokec6 ||\cf4 \strokec4  \cf6 \strokec6 !\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 resumeText \cf6 \strokec6 ||\cf4 \strokec4  \cf6 \strokec6 !\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 preferredLocation \cf6 \strokec6 ||\cf4 \strokec4  \cf6 \strokec6 !\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 companySector\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        setMessage\cf6 \strokec6 (\{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'error'\cf6 \strokec6 ,\cf4 \strokec4  text\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Name, Job Title, Location, Sector, and Resume Text are required.'\cf4 \strokec4  \cf6 \strokec6 \});\cf4 \strokec4 \
        \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
    \
    \cf8 \strokec8 // Validate that at least one work preference and job type is selected\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 workType\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 jobTypePreference\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        setMessage\cf6 \strokec6 (\{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'error'\cf6 \strokec6 ,\cf4 \strokec4  text\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Please select at least one Work Preference AND one Job Type Preference.'\cf4 \strokec4  \cf6 \strokec6 \});\cf4 \strokec4 \
        \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
\
    setIsLoading\cf6 \strokec6 (\cf2 \strokec2 true\cf6 \strokec6 );\cf4 \strokec4 \
    setMessage\cf6 \strokec6 (\cf7 \strokec7 ''\cf6 \strokec6 );\cf4 \strokec4 \
\
    \cf2 \strokec2 try\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf2 \strokec2 await\cf4 \strokec4  setDoc\cf6 \strokec6 (\cf4 \strokec4 docRef\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4  id\cf6 \strokec6 :\cf4 \strokec4  userId \cf6 \strokec6 \});\cf4 \strokec4 \
      setMessage\cf6 \strokec6 (\{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'success'\cf6 \strokec6 ,\cf4 \strokec4  text\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Profile saved successfully! Companies can now search for you.'\cf4 \strokec4  \cf6 \strokec6 \});\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 catch\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 error\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      console\cf6 \strokec6 .\cf4 \strokec4 error\cf6 \strokec6 (\cf7 \strokec7 "Error saving document: "\cf6 \strokec6 ,\cf4 \strokec4  error\cf6 \strokec6 );\cf4 \strokec4 \
      setMessage\cf6 \strokec6 (\{\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'error'\cf6 \strokec6 ,\cf4 \strokec4  text\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Error saving profile. See console for details.'\cf4 \strokec4  \cf6 \strokec6 \});\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 finally\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      setIsLoading\cf6 \strokec6 (\cf2 \strokec2 false\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-white p-8 rounded-xl shadow-2xl max-w-3xl mx-auto border border-gray-100"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 h2 className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold text-gray-800 mb-6 border-b pb-2"\cf6 \strokec6 >\cf5 \strokec5 Your\cf4 \strokec4  \cf5 \strokec5 Talent\cf4 \strokec4  \cf5 \strokec5 Profile\cf4 \strokec4  \cf6 \strokec6 (\cf5 \strokec5 Free\cf6 \strokec6 )</\cf4 \strokec4 h2\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-sm text-gray-600 mb-6"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf5 \strokec5 This\cf4 \strokec4  profile\cf6 \strokec6 ,\cf4 \strokec4  along \cf2 \strokec2 with\cf4 \strokec4  your resume text\cf6 \strokec6 ,\cf4 \strokec4  will be searchable by companies using our \cf5 \strokec5 AI\cf4 \strokec4  tool\cf6 \strokec6 .\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
\
      \cf6 \strokec6 \{\cf4 \strokec4 message \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\{\cf7 \strokec7 `p-3 rounded-lg mb-4 \cf6 \strokec6 $\{\cf4 \strokec4 \
          message\cf6 \strokec6 .\cf2 \strokec2 type\cf4 \strokec4  \cf6 \strokec6 ===\cf4 \strokec4  \cf7 \strokec7 'success'\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'bg-green-100 text-green-700'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'bg-red-100 text-red-700'\cf4 \strokec4 \
        \cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}>\cf4 \strokec4 \
          \cf6 \strokec6 \{\cf4 \strokec4 message\cf6 \strokec6 .\cf4 \strokec4 text\cf6 \strokec6 \}\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 )\}\cf4 \strokec4 \
\
      \cf6 \strokec6 <\cf4 \strokec4 form onSubmit\cf6 \strokec6 =\{\cf4 \strokec4 handleSubmit\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "space-y-6"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "grid grid-cols-1 md:grid-cols-2 gap-6"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 Input\cf4 \strokec4  label\cf6 \strokec6 =\cf7 \strokec7 "Full Name (for display)"\cf4 \strokec4  name\cf6 \strokec6 =\cf7 \strokec7 "name"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 handleChange\cf6 \strokec6 \}\cf4 \strokec4  required />\
          \cf6 \strokec6 <\cf5 \strokec5 Input\cf4 \strokec4  label\cf6 \strokec6 =\cf7 \strokec7 "Current/Desired Job Title"\cf4 \strokec4  name\cf6 \strokec6 =\cf7 \strokec7 "jobTitle"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 jobTitle\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 handleChange\cf6 \strokec6 \}\cf4 \strokec4  required />\
          \
          \cf6 \strokec6 \{\cf8 \strokec8 /* UPDATED FIELD: Preferred Location */\cf6 \strokec6 \}\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 Input\cf4 \strokec4  \
            label\cf6 \strokec6 =\cf7 \strokec7 "Preferred Location (Comma-separated cities/areas)"\cf4 \strokec4  \
            name\cf6 \strokec6 =\cf7 \strokec7 "preferredLocation"\cf4 \strokec4  \
            value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 preferredLocation\cf6 \strokec6 \}\cf4 \strokec4  \
            onChange\cf6 \strokec6 =\{\cf4 \strokec4 handleChange\cf6 \strokec6 \}\cf4 \strokec4  \
            placeholder\cf6 \strokec6 =\cf7 \strokec7 "e.g., San Francisco, Austin, Remote"\cf4 \strokec4  \
            required \
          />\
          \cf6 \strokec6 <\cf5 \strokec5 Input\cf4 \strokec4  label\cf6 \strokec6 =\cf7 \strokec7 "Desired Annual Pay ($)"\cf4 \strokec4  name\cf6 \strokec6 =\cf7 \strokec7 "payPreference"\cf4 \strokec4  \cf2 \strokec2 type\cf6 \strokec6 =\cf7 \strokec7 "number"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 payPreference\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 handleChange\cf6 \strokec6 \}\cf4 \strokec4  min\cf6 \strokec6 =\cf7 \strokec7 "0"\cf4 \strokec4  required />\
          \
          \cf6 \strokec6 \{\cf8 \strokec8 /* NEW FIELD: Company Sector */\cf6 \strokec6 \}\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 Input\cf4 \strokec4  \
            label\cf6 \strokec6 =\cf7 \strokec7 "Preferred Company Sector (e.g., Fintech, Healthcare, Any)"\cf4 \strokec4  \
            name\cf6 \strokec6 =\cf7 \strokec7 "companySector"\cf4 \strokec4  \
            value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 companySector\cf6 \strokec6 \}\cf4 \strokec4  \
            onChange\cf6 \strokec6 =\{\cf4 \strokec4 handleChange\cf6 \strokec6 \}\cf4 \strokec4  \
            required \
          />\
          \
          \cf6 \strokec6 \{\cf8 \strokec8 /* NEW FIELD: Employment Authorization */\cf6 \strokec6 \}\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 label className\cf6 \strokec6 =\cf7 \strokec7 "block text-sm font-medium text-gray-700 mb-1"\cf6 \strokec6 >\cf5 \strokec5 Employment\cf4 \strokec4  \cf5 \strokec5 Authorization\cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 select\
              name\cf6 \strokec6 =\cf7 \strokec7 "employmentAuthorization"\cf4 \strokec4 \
              value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 employmentAuthorization\cf6 \strokec6 \}\cf4 \strokec4 \
              onChange\cf6 \strokec6 =\{\cf4 \strokec4 handleChange\cf6 \strokec6 \}\cf4 \strokec4 \
              className\cf6 \strokec6 =\cf7 \strokec7 "mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"\cf4 \strokec4 \
            \cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 \{\cf5 \strokec5 AUTH_OPTIONS\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 opt \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 <\cf4 \strokec4 option key\cf6 \strokec6 =\{\cf4 \strokec4 opt\cf6 \strokec6 \}\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 opt\cf6 \strokec6 \}>\{\cf4 \strokec4 opt\cf6 \strokec6 \}</\cf4 \strokec4 option\cf6 \strokec6 >)\}\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 select\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \
          \cf6 \strokec6 \{\cf8 \strokec8 /* Work Preference Checkbox Group */\cf6 \strokec6 \}\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 label className\cf6 \strokec6 =\cf7 \strokec7 "block text-sm font-medium text-gray-700 mb-1"\cf6 \strokec6 >\cf5 \strokec5 Work\cf4 \strokec4  \cf5 \strokec5 Preference\cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "mt-1 flex gap-4 p-2 border border-gray-300 rounded-lg bg-gray-50"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 \{\cf5 \strokec5 WORK_TYPE_OPTIONS\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 ((\cf2 \strokec2 type\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 div key\cf6 \strokec6 =\{\cf2 \strokec2 type\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center"\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 input\
                    id\cf6 \strokec6 =\{\cf7 \strokec7 `work-type-\cf6 \strokec6 $\{\cf2 \strokec2 type\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4 \
                    name\cf6 \strokec6 =\cf7 \strokec7 "workType"\cf4 \strokec4 \
                    \cf2 \strokec2 type\cf6 \strokec6 =\cf7 \strokec7 "checkbox"\cf4 \strokec4 \
                    value\cf6 \strokec6 =\{\cf2 \strokec2 type\cf6 \strokec6 \}\cf4 \strokec4 \
                    checked\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 workType\cf6 \strokec6 .\cf4 \strokec4 includes\cf6 \strokec6 (\cf2 \strokec2 type\cf6 \strokec6 )\}\cf4 \strokec4 \
                    onChange\cf6 \strokec6 =\{(\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  handleCheckboxChange\cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'workType'\cf6 \strokec6 )\}\cf4 \strokec4 \
                    className\cf6 \strokec6 =\cf7 \strokec7 "h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"\cf4 \strokec4 \
                  />\
                  \cf6 \strokec6 <\cf4 \strokec4 label htmlFor\cf6 \strokec6 =\{\cf7 \strokec7 `work-type-\cf6 \strokec6 $\{\cf2 \strokec2 type\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "ml-2 text-sm font-medium text-gray-700 select-none"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 \{\cf2 \strokec2 type\cf6 \strokec6 \}\cf4 \strokec4 \
                  \cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 ))\}\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \
          \cf6 \strokec6 \{\cf8 \strokec8 /* NEW FIELD: Job Type Preference Checkbox Group */\cf6 \strokec6 \}\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 label className\cf6 \strokec6 =\cf7 \strokec7 "block text-sm font-medium text-gray-700 mb-1"\cf6 \strokec6 >\cf5 \strokec5 Job\cf4 \strokec4  \cf5 \strokec5 Type\cf4 \strokec4  \cf5 \strokec5 Preference\cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "mt-1 flex flex-wrap gap-4 p-2 border border-gray-300 rounded-lg bg-gray-50"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 \{\cf5 \strokec5 JOB_TYPE_OPTIONS\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 ((\cf2 \strokec2 type\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 div key\cf6 \strokec6 =\{\cf2 \strokec2 type\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center"\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 input\
                    id\cf6 \strokec6 =\{\cf7 \strokec7 `job-type-\cf6 \strokec6 $\{\cf2 \strokec2 type\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4 \
                    name\cf6 \strokec6 =\cf7 \strokec7 "jobTypePreference"\cf4 \strokec4 \
                    \cf2 \strokec2 type\cf6 \strokec6 =\cf7 \strokec7 "checkbox"\cf4 \strokec4 \
                    value\cf6 \strokec6 =\{\cf2 \strokec2 type\cf6 \strokec6 \}\cf4 \strokec4 \
                    checked\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 jobTypePreference\cf6 \strokec6 .\cf4 \strokec4 includes\cf6 \strokec6 (\cf2 \strokec2 type\cf6 \strokec6 )\}\cf4 \strokec4 \
                    onChange\cf6 \strokec6 =\{(\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  handleCheckboxChange\cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'jobTypePreference'\cf6 \strokec6 )\}\cf4 \strokec4 \
                    className\cf6 \strokec6 =\cf7 \strokec7 "h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"\cf4 \strokec4 \
                  />\
                  \cf6 \strokec6 <\cf4 \strokec4 label htmlFor\cf6 \strokec6 =\{\cf7 \strokec7 `job-type-\cf6 \strokec6 $\{\cf2 \strokec2 type\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "ml-2 text-sm font-medium text-gray-700 select-none"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 \{\cf2 \strokec2 type\cf6 \strokec6 \}\cf4 \strokec4 \
                  \cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 ))\}\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 \{\cf8 \strokec8 /* END NEW FIELD */\cf6 \strokec6 \}\cf4 \strokec4 \
\
          \cf6 \strokec6 <\cf5 \strokec5 Input\cf4 \strokec4  label\cf6 \strokec6 =\cf7 \strokec7 "LinkedIn URL (for contact)"\cf4 \strokec4  name\cf6 \strokec6 =\cf7 \strokec7 "linkedinUrl"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 linkedinUrl\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 handleChange\cf6 \strokec6 \}\cf4 \strokec4  placeholder\cf6 \strokec6 =\cf7 \strokec7 "https://linkedin.com/in/..."\cf4 \strokec4  />\
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
        \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 label className\cf6 \strokec6 =\cf7 \strokec7 "block text-sm font-medium text-gray-700 mb-1"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf5 \strokec5 Resume\cf4 \strokec4  \cf5 \strokec5 Text\cf4 \strokec4  \cf6 \strokec6 (\cf5 \strokec5 Paste\cf4 \strokec4  or \cf5 \strokec5 Type\cf4 \strokec4  \cf6 \strokec6 -\cf4 \strokec4  \cf6 \strokec6 **\cf5 \strokec5 CRITICAL\cf4 \strokec4  \cf2 \strokec2 for\cf4 \strokec4  \cf5 \strokec5 AI\cf4 \strokec4  \cf5 \strokec5 Search\cf6 \strokec6 **)\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 textarea\
            name\cf6 \strokec6 =\cf7 \strokec7 "resumeText"\cf4 \strokec4 \
            rows\cf6 \strokec6 =\cf7 \strokec7 "10"\cf4 \strokec4 \
            value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 resumeText\cf6 \strokec6 \}\cf4 \strokec4 \
            onChange\cf6 \strokec6 =\{\cf4 \strokec4 handleChange\cf6 \strokec6 \}\cf4 \strokec4 \
            placeholder\cf6 \strokec6 =\cf7 \strokec7 "Paste your resume/CV text here. Include relevant skills, experience, and education."\cf4 \strokec4 \
            className\cf6 \strokec6 =\cf7 \strokec7 "mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 border"\cf4 \strokec4 \
            required\
          />\
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
        \cf6 \strokec6 <\cf4 \strokec4 button\
          \cf2 \strokec2 type\cf6 \strokec6 =\cf7 \strokec7 "submit"\cf4 \strokec4 \
          disabled\cf6 \strokec6 =\{\cf4 \strokec4 isLoading\cf6 \strokec6 \}\cf4 \strokec4 \
          className\cf6 \strokec6 =\{\cf7 \strokec7 `w-full py-3 px-4 border border-transparent rounded-lg shadow-md text-white font-semibold transition duration-150 ease-in-out \cf6 \strokec6 $\{\cf4 \strokec4 \
            isLoading \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'bg-indigo-400 cursor-not-allowed'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'bg-indigo-600 hover:bg-indigo-700'\cf4 \strokec4 \
          \cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4 \
        \cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 \{\cf4 \strokec4 isLoading \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'Saving Profile...'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Save & Make Profile Searchable'\cf6 \strokec6 \}\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 button\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 form\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
  \cf6 \strokec6 );\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 Input\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4  label\cf6 \strokec6 ,\cf4 \strokec4  name\cf6 \strokec6 ,\cf4 \strokec4  \cf2 \strokec2 type\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 'text'\cf6 \strokec6 ,\cf4 \strokec4  value\cf6 \strokec6 ,\cf4 \strokec4  onChange\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 ...\cf4 \strokec4 props \cf6 \strokec6 \})\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
  \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 <\cf4 \strokec4 label htmlFor\cf6 \strokec6 =\{\cf4 \strokec4 name\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "block text-sm font-medium text-gray-700 mb-1"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 \{\cf4 \strokec4 label\cf6 \strokec6 \}\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 <\cf4 \strokec4 input\
      id\cf6 \strokec6 =\{\cf4 \strokec4 name\cf6 \strokec6 \}\cf4 \strokec4 \
      name\cf6 \strokec6 =\{\cf4 \strokec4 name\cf6 \strokec6 \}\cf4 \strokec4 \
      \cf2 \strokec2 type\cf6 \strokec6 =\{\cf2 \strokec2 type\cf6 \strokec6 \}\cf4 \strokec4 \
      value\cf6 \strokec6 =\{\cf4 \strokec4 value\cf6 \strokec6 \}\cf4 \strokec4 \
      onChange\cf6 \strokec6 =\{\cf4 \strokec4 onChange\cf6 \strokec6 \}\cf4 \strokec4 \
      className\cf6 \strokec6 =\cf7 \strokec7 "mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"\cf4 \strokec4 \
      \cf6 \strokec6 \{...\cf4 \strokec4 props\cf6 \strokec6 \}\cf4 \strokec4 \
    />\
  \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 );\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // --- MODIFIED COMPANY SEARCH COMPONENT ---\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 CompanySearch\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4  candidates \cf6 \strokec6 \})\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 currentQuery\cf6 \strokec6 ,\cf4 \strokec4  setCurrentQuery\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf7 \strokec7 ''\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 chatHistory\cf6 \strokec6 ,\cf4 \strokec4  setChatHistory\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 ([]);\cf4 \strokec4  \cf8 \strokec8 // Stores \{ role: 'user'|'model', content: string \}\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 results\cf6 \strokec6 ,\cf4 \strokec4  setResults\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 );\cf4 \strokec4  \cf8 \strokec8 // Stores the final structured candidate list\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 isLoading\cf6 \strokec6 ,\cf4 \strokec4  setIsLoading\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 false\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 error\cf6 \strokec6 ,\cf4 \strokec4  setError\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 );\cf4 \strokec4 \
\
  \cf8 \strokec8 // Auto-scroll logic for chat\cf4 \strokec4 \
  useEffect\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  chatContainer \cf6 \strokec6 =\cf4 \strokec4  document\cf6 \strokec6 .\cf4 \strokec4 getElementById\cf6 \strokec6 (\cf7 \strokec7 'chat-history'\cf6 \strokec6 );\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 chatContainer\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      chatContainer\cf6 \strokec6 .\cf4 \strokec4 scrollTop \cf6 \strokec6 =\cf4 \strokec4  chatContainer\cf6 \strokec6 .\cf4 \strokec4 scrollHeight\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 chatHistory\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  handleSearch \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 async\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    e\cf6 \strokec6 .\cf4 \strokec4 preventDefault\cf6 \strokec6 ();\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 currentQuery\cf6 \strokec6 .\cf4 \strokec4 trim\cf6 \strokec6 ())\cf4 \strokec4  \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
\
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 candidates\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      setError\cf6 \strokec6 (\cf7 \strokec7 "No candidate profiles are currently available in the database to search."\cf6 \strokec6 );\cf4 \strokec4 \
      \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
\
    \cf8 \strokec8 // 1. Add user query to history\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  newUserMessage \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  role\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'user'\cf6 \strokec6 ,\cf4 \strokec4  content\cf6 \strokec6 :\cf4 \strokec4  currentQuery\cf6 \strokec6 .\cf4 \strokec4 trim\cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 \};\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  updatedHistory \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [...\cf4 \strokec4 chatHistory\cf6 \strokec6 ,\cf4 \strokec4  newUserMessage\cf6 \strokec6 ];\cf4 \strokec4 \
    setChatHistory\cf6 \strokec6 (\cf4 \strokec4 updatedHistory\cf6 \strokec6 );\cf4 \strokec4 \
    setCurrentQuery\cf6 \strokec6 (\cf7 \strokec7 ''\cf6 \strokec6 );\cf4 \strokec4 \
    \
    setIsLoading\cf6 \strokec6 (\cf2 \strokec2 true\cf6 \strokec6 );\cf4 \strokec4 \
    setError\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 );\cf4 \strokec4 \
\
    \cf2 \strokec2 try\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf8 \strokec8 // 2. Call the AI with the entire history for iterative filtering\cf4 \strokec4 \
      \cf8 \strokec8 // It now returns an object \{ conversationalResponse, filteredCandidates \}\cf4 \strokec4 \
      \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  conversationalResponse\cf6 \strokec6 ,\cf4 \strokec4  filteredCandidates \cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  searchCandidates\cf6 \strokec6 (\cf4 \strokec4 updatedHistory\cf6 \strokec6 ,\cf4 \strokec4  candidates\cf6 \strokec6 );\cf4 \strokec4 \
      \
      setResults\cf6 \strokec6 (\cf4 \strokec4 filteredCandidates\cf6 \strokec6 );\cf4 \strokec4  \cf8 \strokec8 // Update the structured results\cf4 \strokec4 \
      \
      \cf8 \strokec8 // 3. Add the model's generated, context-aware response to history\cf4 \strokec4 \
      setChatHistory\cf6 \strokec6 (\cf4 \strokec4 prev \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 [...\cf4 \strokec4 prev\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  role\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'model'\cf6 \strokec6 ,\cf4 \strokec4  content\cf6 \strokec6 :\cf4 \strokec4  conversationalResponse \cf6 \strokec6 \}]);\cf4 \strokec4 \
      \
    \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 catch\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 err\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      console\cf6 \strokec6 .\cf4 \strokec4 error\cf6 \strokec6 (\cf7 \strokec7 "Error in CompanySearch handleSearch:"\cf6 \strokec6 ,\cf4 \strokec4  err\cf6 \strokec6 );\cf4 \strokec4 \
      setError\cf6 \strokec6 (\cf7 \strokec7 "An unexpected error occurred during AI search. Check the console for details."\cf6 \strokec6 );\cf4 \strokec4 \
      setChatHistory\cf6 \strokec6 (\cf4 \strokec4 prev \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 [...\cf4 \strokec4 prev\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  role\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'model'\cf6 \strokec6 ,\cf4 \strokec4  content\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "I encountered an error while processing your request. Please check the console for details."\cf4 \strokec4  \cf6 \strokec6 \}]);\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 finally\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      setIsLoading\cf6 \strokec6 (\cf2 \strokec2 false\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \
  \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 ChatMessage\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4  role\cf6 \strokec6 ,\cf4 \strokec4  content \cf6 \strokec6 \})\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\{\cf7 \strokec7 `flex \cf6 \strokec6 $\{\cf4 \strokec4 role \cf6 \strokec6 ===\cf4 \strokec4  \cf7 \strokec7 'user'\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'justify-end'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'justify-start'\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}>\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\{\cf7 \strokec7 `max-w-xl px-4 py-2 rounded-xl shadow-md \cf6 \strokec6 $\{\cf4 \strokec4 \
              role \cf6 \strokec6 ===\cf4 \strokec4  \cf7 \strokec7 'user'\cf4 \strokec4  \
              \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'bg-indigo-600 text-white rounded-br-none'\cf4 \strokec4  \
              \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'bg-gray-200 text-gray-800 rounded-tl-none'\cf4 \strokec4 \
          \cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}>\cf4 \strokec4 \
              \cf6 \strokec6 \{\cf4 \strokec4 content\cf6 \strokec6 \}\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
  \cf6 \strokec6 );\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-white p-8 rounded-xl shadow-2xl max-w-4xl mx-auto border border-gray-100"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 h2 className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold text-gray-800 mb-6 border-b pb-2"\cf6 \strokec6 >\cf5 \strokec5 Talent\cf4 \strokec4  \cf5 \strokec5 Scout\cf4 \strokec4  \cf5 \strokec5 AI\cf4 \strokec4  \cf5 \strokec5 Chatbot\cf4 \strokec4  \cf6 \strokec6 (\cf5 \strokec5 Conversational\cf4 \strokec4  \cf5 \strokec5 Search\cf6 \strokec6 )</\cf4 \strokec4 h2\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-sm text-gray-600 mb-4"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf5 \strokec5 Start\cf4 \strokec4  by asking your initial requirement \cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 .\cf4 \strokec4 g\cf6 \strokec6 .,\cf4 \strokec4  \cf7 \strokec7 "Find a senior engineer with Python skills"\cf6 \strokec6 ).\cf4 \strokec4  \cf5 \strokec5 Then\cf6 \strokec6 ,\cf4 \strokec4  ask follow\cf6 \strokec6 -\cf4 \strokec4 up questions to refine the list \cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 .\cf4 \strokec4 g\cf6 \strokec6 .,\cf4 \strokec4  \cf7 \strokec7 "Filter those results for only remote work and over $150k"\cf6 \strokec6 ).\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 br/>\
        \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "font-semibold text-indigo-600"\cf6 \strokec6 >\cf5 \strokec5 Total\cf4 \strokec4  profiles available \cf2 \strokec2 for\cf4 \strokec4  search\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 candidates\cf6 \strokec6 .\cf4 \strokec4 length\cf6 \strokec6 \}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
\
      \cf6 \strokec6 \{\cf8 \strokec8 /* Chat History Area */\cf6 \strokec6 \}\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 div id\cf6 \strokec6 =\cf7 \strokec7 "chat-history"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "h-96 overflow-y-auto p-4 space-y-4 mb-4 bg-gray-50 rounded-lg border border-gray-200"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 \{\cf4 \strokec4 chatHistory\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "text-center text-gray-500 italic pt-20"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf5 \strokec5 Start\cf4 \strokec4  the conversation\cf6 \strokec6 !\cf4 \strokec4  \cf5 \strokec5 Ask\cf4 \strokec4  the \cf5 \strokec5 AI\cf4 \strokec4  to find specific candidates based on job title\cf6 \strokec6 ,\cf4 \strokec4  skills\cf6 \strokec6 ,\cf4 \strokec4  preferences\cf6 \strokec6 ,\cf4 \strokec4  etc\cf6 \strokec6 .\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
            chatHistory\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 ((\cf4 \strokec4 msg\cf6 \strokec6 ,\cf4 \strokec4  index\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                \cf6 \strokec6 <\cf5 \strokec5 ChatMessage\cf4 \strokec4  key\cf6 \strokec6 =\{\cf4 \strokec4 index\cf6 \strokec6 \}\cf4 \strokec4  role\cf6 \strokec6 =\{\cf4 \strokec4 msg\cf6 \strokec6 .\cf4 \strokec4 role\cf6 \strokec6 \}\cf4 \strokec4  content\cf6 \strokec6 =\{\cf4 \strokec4 msg\cf6 \strokec6 .\cf4 \strokec4 content\cf6 \strokec6 \}\cf4 \strokec4  />\
            \cf6 \strokec6 ))\cf4 \strokec4 \
        \cf6 \strokec6 )\}\cf4 \strokec4 \
        \cf6 \strokec6 \{\cf4 \strokec4 isLoading \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex justify-start"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "max-w-xl px-4 py-2 rounded-xl bg-gray-200 text-gray-800 rounded-tl-none shadow-md flex items-center"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf4 \strokec4 svg className\cf6 \strokec6 =\cf7 \strokec7 "animate-spin h-4 w-4 mr-2 text-indigo-600"\cf4 \strokec4  viewBox\cf6 \strokec6 =\cf7 \strokec7 "0 0 24 24"\cf4 \strokec4 ><circle className\cf6 \strokec6 =\cf7 \strokec7 "opacity-25"\cf4 \strokec4  cx\cf6 \strokec6 =\cf7 \strokec7 "12"\cf4 \strokec4  cy\cf6 \strokec6 =\cf7 \strokec7 "12"\cf4 \strokec4  r\cf6 \strokec6 =\cf7 \strokec7 "10"\cf4 \strokec4  stroke\cf6 \strokec6 =\cf7 \strokec7 "currentColor"\cf4 \strokec4  strokeWidth\cf6 \strokec6 =\cf7 \strokec7 "4"\cf4 \strokec4 ></circle><path className\cf6 \strokec6 =\cf7 \strokec7 "opacity-75"\cf4 \strokec4  fill\cf6 \strokec6 =\cf7 \strokec7 "currentColor"\cf4 \strokec4  d\cf6 \strokec6 =\cf7 \strokec7 "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"\cf4 \strokec4 ></path></svg\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf5 \strokec5 AI\cf4 \strokec4  \cf2 \strokec2 is\cf4 \strokec4  thinking\cf6 \strokec6 ...\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 )\}\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
      \cf6 \strokec6 \{\cf4 \strokec4 error \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "p-3 rounded-lg mb-4 bg-red-100 text-red-700 font-medium"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf5 \strokec5 Error\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 error\cf6 \strokec6 \}\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 )\}\cf4 \strokec4 \
      \
      \cf6 \strokec6 \{\cf8 \strokec8 /* Search Input */\cf6 \strokec6 \}\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 form onSubmit\cf6 \strokec6 =\{\cf4 \strokec4 handleSearch\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "flex gap-4"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 input\
          \cf2 \strokec2 type\cf6 \strokec6 =\cf7 \strokec7 "text"\cf4 \strokec4 \
          value\cf6 \strokec6 =\{\cf4 \strokec4 currentQuery\cf6 \strokec6 \}\cf4 \strokec4 \
          onChange\cf6 \strokec6 =\{(\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setCurrentQuery\cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\cf6 \strokec6 )\}\cf4 \strokec4 \
          placeholder\cf6 \strokec6 =\cf7 \strokec7 "Refine search or ask your next question..."\cf4 \strokec4 \
          className\cf6 \strokec6 =\cf7 \strokec7 "flex-grow p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"\cf4 \strokec4 \
          disabled\cf6 \strokec6 =\{\cf4 \strokec4 isLoading \cf6 \strokec6 ||\cf4 \strokec4  candidates\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 \}\cf4 \strokec4 \
        />\
        \cf6 \strokec6 <\cf4 \strokec4 button\
          \cf2 \strokec2 type\cf6 \strokec6 =\cf7 \strokec7 "submit"\cf4 \strokec4 \
          disabled\cf6 \strokec6 =\{\cf4 \strokec4 isLoading \cf6 \strokec6 ||\cf4 \strokec4  candidates\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  \cf6 \strokec6 !\cf4 \strokec4 currentQuery\cf6 \strokec6 .\cf4 \strokec4 trim\cf6 \strokec6 ()\}\cf4 \strokec4 \
          className\cf6 \strokec6 =\{\cf7 \strokec7 `py-3 px-6 rounded-lg shadow-md text-white font-semibold transition duration-150 ease-in-out \cf6 \strokec6 $\{\cf4 \strokec4 \
            isLoading \cf6 \strokec6 ||\cf4 \strokec4  candidates\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  \cf6 \strokec6 !\cf4 \strokec4 currentQuery\cf6 \strokec6 .\cf4 \strokec4 trim\cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'bg-indigo-400 cursor-not-allowed'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'bg-indigo-600 hover:bg-indigo-700'\cf4 \strokec4 \
          \cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4 \
        \cf6 \strokec6 >\cf4 \strokec4 \
          \cf5 \strokec5 Send\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 button\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 form\cf6 \strokec6 >\cf4 \strokec4 \
\
      \cf6 \strokec6 \{\cf8 \strokec8 /* Structured Results Display */\cf6 \strokec6 \}\cf4 \strokec4 \
      \cf6 \strokec6 \{\cf4 \strokec4 results \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "mt-8 pt-6 border-t border-gray-200 space-y-6"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 h3 className\cf6 \strokec6 =\cf7 \strokec7 "text-xl font-bold text-gray-700"\cf6 \strokec6 >\cf5 \strokec5 Latest\cf4 \strokec4  \cf5 \strokec5 Filtered\cf4 \strokec4  \cf5 \strokec5 Candidates\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4 results\cf6 \strokec6 .\cf4 \strokec4 length\cf6 \strokec6 \})</\cf4 \strokec4 h3\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 \{\cf4 \strokec4 results\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 ((\cf4 \strokec4 candidate\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div key\cf6 \strokec6 =\{\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "p-4 border border-indigo-200 rounded-lg shadow-sm bg-indigo-50"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex justify-between items-start mb-2"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 h4 className\cf6 \strokec6 =\cf7 \strokec7 "text-lg font-semibold text-indigo-700"\cf6 \strokec6 >\{\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 \}</\cf4 \strokec4 h4\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "text-xs font-medium text-gray-500 space-y-1"\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "inline-block bg-indigo-200 text-indigo-800 rounded-full px-3 py-1 text-xs font-semibold mr-2"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 \{\cf8 \strokec8 /* Display workType array joined by ' / ' */\cf6 \strokec6 \}\cf4 \strokec4 \
                    \cf6 \strokec6 \{\cf5 \strokec5 Array\cf6 \strokec6 .\cf4 \strokec4 isArray\cf6 \strokec6 (\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 workType\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  candidate\cf6 \strokec6 .\cf4 \strokec4 workType\cf6 \strokec6 .\cf4 \strokec4 join\cf6 \strokec6 (\cf7 \strokec7 ' / '\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  candidate\cf6 \strokec6 .\cf4 \strokec4 workType\cf6 \strokec6 \}\cf4 \strokec4 \
                  \cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "inline-block bg-pink-200 text-pink-800 rounded-full px-3 py-1 text-xs font-semibold"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 \{\cf8 \strokec8 /* Display jobTypePreference array joined by ' / ' */\cf6 \strokec6 \}\cf4 \strokec4 \
                    \cf6 \strokec6 \{\cf5 \strokec5 Array\cf6 \strokec6 .\cf4 \strokec4 isArray\cf6 \strokec6 (\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 jobTypePreference\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  candidate\cf6 \strokec6 .\cf4 \strokec4 jobTypePreference\cf6 \strokec6 .\cf4 \strokec4 join\cf6 \strokec6 (\cf7 \strokec7 ' / '\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  candidate\cf6 \strokec6 .\cf4 \strokec4 jobTypePreference\cf6 \strokec6 \}\cf4 \strokec4 \
                  \cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-900 font-medium mb-1"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 \{\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 jobTitle\cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 &\cf4 \strokec4 middot\cf6 \strokec6 ;\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 preferredLocation\cf6 \strokec6 \}\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "text-sm text-gray-600 mb-2"\cf6 \strokec6 >\cf4 \strokec4 \
                 \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "font-semibold text-gray-800"\cf6 \strokec6 >\cf5 \strokec5 Sector\cf4 \strokec4 :</span\cf6 \strokec6 >\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 companySector\cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 &\cf4 \strokec4 middot\cf6 \strokec6 ;\cf4 \strokec4  \
                 \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "font-semibold text-gray-800"\cf6 \strokec6 >\cf5 \strokec5 Auth\cf4 \strokec4 :</span\cf6 \strokec6 >\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 employmentAuthorization\cf6 \strokec6 \}\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-green-700 font-bold mb-3"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf5 \strokec5 Desired\cf4 \strokec4  \cf5 \strokec5 Pay\cf6 \strokec6 :\cf4 \strokec4  $\cf6 \strokec6 \{\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 payPreference\cf6 \strokec6 .\cf4 \strokec4 toLocaleString\cf6 \strokec6 (\cf7 \strokec7 'en-US'\cf6 \strokec6 )\}\cf4 \strokec4  \cf6 \strokec6 /\cf4 \strokec4  \cf5 \strokec5 Year\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-sm text-gray-600 italic mb-3"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "font-semibold text-indigo-800"\cf6 \strokec6 >\cf5 \strokec5 AI\cf4 \strokec4  \cf5 \strokec5 Summary\cf4 \strokec4 :</span\cf6 \strokec6 >\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 summary\cf6 \strokec6 \}\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 a\
                href\cf6 \strokec6 =\{\cf4 \strokec4 candidate\cf6 \strokec6 .\cf4 \strokec4 linkedinUrl\cf6 \strokec6 \}\cf4 \strokec4 \
                target\cf6 \strokec6 =\cf7 \strokec7 "_blank"\cf4 \strokec4 \
                rel\cf6 \strokec6 =\cf7 \strokec7 "noopener noreferrer"\cf4 \strokec4 \
                className\cf6 \strokec6 =\cf7 \strokec7 "text-sm text-blue-600 hover:text-blue-800 hover:underline transition font-semibold"\cf4 \strokec4 \
              \cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 \{\cf8 \strokec8 /* This link is the 'paid unlock' feature demonstration */\cf6 \strokec6 \}\cf4 \strokec4 \
                \cf5 \strokec5 Contact\cf4 \strokec4  \cf5 \strokec5 Candidate\cf4 \strokec4  \cf6 \strokec6 (\cf5 \strokec5 View\cf4 \strokec4  \cf5 \strokec5 LinkedIn\cf4 \strokec4  \cf5 \strokec5 Profile\cf6 \strokec6 )\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 a\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 ))\}\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 )\}\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
  \cf6 \strokec6 );\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \strokec8 // --- MAIN APPLICATION COMPONENT ---\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 default\cf4 \strokec4  \cf2 \strokec2 function\cf4 \strokec4  \cf5 \strokec5 App\cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  db\cf6 \strokec6 ,\cf4 \strokec4  userId\cf6 \strokec6 ,\cf4 \strokec4  isAuthReady \cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useFirebase\cf6 \strokec6 ();\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  candidates \cf6 \strokec6 =\cf4 \strokec4  useCandidateData\cf6 \strokec6 (\cf4 \strokec4 db\cf6 \strokec6 ,\cf4 \strokec4  isAuthReady\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 currentView\cf6 \strokec6 ,\cf4 \strokec4  setCurrentView\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf7 \strokec7 'candidate'\cf6 \strokec6 );\cf4 \strokec4  \cf8 \strokec8 // 'candidate' or 'company'\cf4 \strokec4 \
\
  \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 isAuthReady\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center justify-center min-h-screen bg-gray-50"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "text-center p-8 bg-white rounded-xl shadow-lg"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 svg className\cf6 \strokec6 =\cf7 \strokec7 "animate-spin h-8 w-8 text-indigo-600 mx-auto mb-4"\cf4 \strokec4  viewBox\cf6 \strokec6 =\cf7 \strokec7 "0 0 24 24"\cf4 \strokec4 ><circle className\cf6 \strokec6 =\cf7 \strokec7 "opacity-25"\cf4 \strokec4  cx\cf6 \strokec6 =\cf7 \strokec7 "12"\cf4 \strokec4  cy\cf6 \strokec6 =\cf7 \strokec7 "12"\cf4 \strokec4  r\cf6 \strokec6 =\cf7 \strokec7 "10"\cf4 \strokec4  stroke\cf6 \strokec6 =\cf7 \strokec7 "currentColor"\cf4 \strokec4  strokeWidth\cf6 \strokec6 =\cf7 \strokec7 "4"\cf4 \strokec4 ></circle><path className\cf6 \strokec6 =\cf7 \strokec7 "opacity-75"\cf4 \strokec4  fill\cf6 \strokec6 =\cf7 \strokec7 "currentColor"\cf4 \strokec4  d\cf6 \strokec6 =\cf7 \strokec7 "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"\cf4 \strokec4 ></path></svg\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-medium"\cf6 \strokec6 >\cf5 \strokec5 Initializing\cf4 \strokec4  application and authenticating\cf6 \strokec6 ...</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 );\cf4 \strokec4 \
  \cf6 \strokec6 \}\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "min-h-screen bg-gray-50 font-sans"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf5 \strokec5 Header\cf4 \strokec4  currentView\cf6 \strokec6 =\{\cf4 \strokec4 currentView\cf6 \strokec6 \}\cf4 \strokec4  setCurrentView\cf6 \strokec6 =\{\cf4 \strokec4 setCurrentView\cf6 \strokec6 \}\cf4 \strokec4  />\
\
      \cf6 \strokec6 <\cf4 \strokec4 main className\cf6 \strokec6 =\cf7 \strokec7 "p-4 pb-12 max-w-7xl mx-auto"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "text-right mb-4 text-sm text-gray-500"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf5 \strokec5 Your\cf4 \strokec4  \cf5 \strokec5 User\cf4 \strokec4  \cf5 \strokec5 ID\cf4 \strokec4  \cf6 \strokec6 (\cf2 \strokec2 for\cf4 \strokec4  profile reference\cf6 \strokec6 ):\cf4 \strokec4  \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "font-mono text-gray-700 bg-gray-200 p-1 rounded"\cf6 \strokec6 >\{\cf4 \strokec4 userId\cf6 \strokec6 \}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 \{\cf4 \strokec4 currentView \cf6 \strokec6 ===\cf4 \strokec4  \cf7 \strokec7 'candidate'\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 CandidateProfile\cf4 \strokec4  db\cf6 \strokec6 =\{\cf4 \strokec4 db\cf6 \strokec6 \}\cf4 \strokec4  userId\cf6 \strokec6 =\{\cf4 \strokec4 userId\cf6 \strokec6 \}\cf4 \strokec4  />\
        \cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 CompanySearch\cf4 \strokec4  candidates\cf6 \strokec6 =\{\cf4 \strokec4 candidates\cf6 \strokec6 \}\cf4 \strokec4  />\
        \cf6 \strokec6 )\}\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 main\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
  \cf6 \strokec6 );\cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6 \}\cf4 \strokec4 \
\
}