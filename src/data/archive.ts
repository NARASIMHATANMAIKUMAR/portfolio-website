import {profileData as profile} from './profile'

export const roles = ['AI Engineer','ML Engineer','Python Backend']
export const chapters = ['Origin','Systems','Engineering logs','Timeline','Convergence','Contact']
export const years = [
 ['2024','Foundations','Started B.Tech CSE at Amrita. Algorithms, databases, operating systems and networks.'],
 ['2025','Applications','Built a search index and a storefront. Explored agents and the Model Context Protocol.'],
 ['2026','Autonomous systems','SnipeIt, VALTIX, parcel monitoring, ML evaluation and ZeroOps with Team Server Squad.'],
 ['Now','The next branch','Seeking internships in AI engineering, machine learning and Python backend development.']
]

function entry(name:string, repo:string, stack:string, problem:string, flow:string, decision:string, check:string, next:string){
 return {name, url: repo.startsWith('https')?repo:profile.github+(repo?'/'+repo:''), label:!repo?'GitHub profile':name==='ZeroOps'?'Related framework':'Repository',stack:stack.split(', '),problem,steps:flow.split(' → '),decision,check,next}
}
export const systems = [
 entry('SnipeIt','SnipeIt-Starter','Python, FastAPI, PostgreSQL, LLMs, React, TypeScript, Webhooks, Gmail OAuth2',
 'Find relevant internships across 140+ job boards and feeds, then tailor a one-page résumé to each role.',
 'Collect listing → Match job description → Rewrite from verified experience → Render LaTeX → Track replies',
 'A grounded critic restricts rewrites to the candidate’s experience. Telegram controls the pipeline and Gmail classifies recruiter replies.',
 'Compare each rewritten claim with its source. Keyword overlap alone cannot establish accuracy.',
 'Flag unsupported sentences for review before export.'),
 entry('VALTIX','VALTIX-Value-Aware-Recovery-Intelligence','Python, FastAPI, Machine learning, TypeScript, Node.js, Webhooks',
 'Recover failed subscription payments while preventing duplicate charges.',
 'Verify webhook → Apply policy → Predict recovery and churn → Rank by expected utility → Verify action',
 'The LLM extracts CRM notes. Only deterministic policy and eligible scored actions can drive recovery.',
 '500+ simulated declines produced no double charges in the reported tests. Live gateway behavior remains a separate question.',
 'Test delayed and out-of-order delivery across gateway outages.'),
 entry('Smart Parcel','Cargo-Senitnel','STM32, Kotlin, Firebase, Bluetooth',
 'Show where a shipment was opened, tilted or dropped.',
 'Read reed switch and IMU → Send Bluetooth frame → Attach phone GPS → Sync to Firebase',
 'The Android gateway reconnects over RFCOMM and supplies location, so the sensor board depends on a nearby phone.',
 'Compare the LCD reading with the dashboard before and after reconnecting.',
 'Buffer events during extended phone outages.'),
 entry('ZeroOps','nitrostack','MCP, TypeScript, Node.js, Docker, CI/CD',
 'Connect AI assistants to deployment workflows. Built with Team Server Squad for MCP To The Moon.',
 'Receive agent request → Invoke MCP tool → Generate Dockerfile → Trigger GitHub CI/CD → Deploy',
 'A shared tool interface supports multiple assistants. Deployment still depends on provider configuration.',
 'Inspect generated build instructions and the resulting workflow status independently.',
 'Add a deployment preview with a human approval step.'),
 entry('NitroStack','nitrostack','MCP, TypeScript, Node.js, JSON-RPC',
 'Make tool calls predictable across MCP clients.',
 'Read JSON-RPC → Validate schema → Execute tool → Return structured result',
 'Customized typed tools, structured errors and stdio buffer guards. Runtime validation adds work but catches malformed requests.',
 'Check invalid arguments and fragmented messages across stdio and SSE.',
 'Expand transport compatibility tests.'),
 entry('ML Evaluation Suite','ml-model-training-capstone-project','Python, Machine learning, Scikit-Learn, Pandas, NumPy',
 'Compare models without letting held-out data influence training.',
 'Split data → Fit preprocessing within folds → Tune parameters → Evaluate held-out predictions',
 'ColumnTransformer and Pipeline keep encoding and scaling inside cross-validation. Repeated fitting costs training time.',
 'Compare F1, ROC-AUC and confusion matrices for classification. Use RMSE for regression.',
 'Track error patterns across data slices.'),
 entry('FutureMe','future-me','JavaScript, LLMs, LocalStorage',
 'Turn a long-term goal into milestones based on recorded progress.',
 'Set goal → Track pace → Estimate milestone → Generate reflection',
 'A dependency-free browser app stores progress locally. Clearing browser data can remove that history.',
 'Compare projections at different progress rates. Estimates depend on consistent input.',
 'Offer portable progress backups.'),
 entry('MERN Storefront',profile.githubAccount2+'/final','TypeScript, React, Node.js, Express, MongoDB',
 'Keep product browsing, carts and order tracking consistent across client and server.',
 'Filter catalog → Update cart → Authenticate → Track order',
 'Shared TypeScript types align API payloads. Protected admin routes still need server-side authorization.',
 'Attempt an admin operation with an ordinary user account and check that it is rejected.',
 'Add concurrent cart update tests.'),
 entry('Search Engine','Custom-Search-Engine','Python, Tries, KMP, Rabin-Karp',
 'Search documents from the command line and add new ones while the program runs.',
 'Add documents → Suggest words by prefix → Match with KMP or Rabin-Karp → Rank by frequency',
 'A trie supports autocomplete. Ranking by match count is easy to explain but can favor longer documents.',
 'Compare match counts and search times for the same queries with both algorithms.',
 'Compare frequency ranking with length-normalized scores.')
]
export type System = typeof systems[number]
export const logs:[number,string,string][]=[
 [1,'What if a webhook arrives twice?','Trace both deliveries to the same payment. Replaying a notification must never repeat a charge.'],
 [1,'Who decides whether to retry?','An ambiguous CRM note can change a model’s interpretation. Keep extraction separate from action selection.'],
 [5,'Did the model see the test data?','Check where the scaler learns its statistics. Fitting it before splitting leaks information across folds.'],
 [4,'Where does a message end?','One stream read may contain only part of a message. Inspect the buffer before parsing JSON.'],
 [2,'What happens when Bluetooth drops?','Follow the last complete sensor frame through the Android gateway and compare timestamps after reconnecting.']
]
