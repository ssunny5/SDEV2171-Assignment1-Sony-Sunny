
## Reflection Prompt

Include a short reflection addressing the following questions.
> **All reflection questions must be answered** to be eligible for full marks.
>
> Each response should be approximately **2 to 4 sentences** and should reference specific parts of your project where appropriate.
>
> **Honest reflections** about challenges, mistakes, or confusion are encouraged and **will not negatively impact your grade**.

- Describe how your application handles user authentication. Where is the authentication state stored and how is it accessed across the app?
- Explain how your registration and login flows work. Which components or files handle these processes and how is user feedback provided?
- If you implemented session persistence, describe how your application restores the user session when the app starts. If you did not implement it, explain that choice and describe how the app starts in an unauthenticated state.
- Explain how you access protected backend endpoints. Where do you attach the authentication token and how does your app handle invalid or expired tokens?
- Describe one challenge you encountered while implementing authentication, session management, or protected API access. Explain how you resolved the issue.
- Choose one commit from your Git history that represents meaningful progress in this assignment. Include the commit message and explain what was implemented in that commit.


***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***
- Describe how your application handles user authentication. Where is the authentication state stored and how is it accessed across the app?

My application uses JWT-based authentication to manage user access. The authentication status, and session restoration status, is managed centrally in AppContext.tsx
using React Context and useState. All screens can access the authentication state and related functions through the useAppContext() hook. I implemented protected navigation in _layout.tsx to prevent unauthenticated users from accessing protected screens.

- Explain how your registration and login flows work. Which components or files handle these processes and how is user feedback provided?

The login.tsx and register.tsx screens collect user information, validate input fields, and call the corresponding authentication functions in the /auth/login and /auth/register endpoints.. After successful authentication, the user information and JWT are stored in the shared authentication state, and the user is automatically directed to the Home screen. To inform users about the status of their requests, I used loading indicators, validation messages, and error feedback.

- If you implemented session persistence, describe how your application restores the user session when the app starts. If you did not implement it, explain that choice and describe how the app starts in an unauthenticated state.

I implemented session persistance using expo-secure-store to securely store the JWT on mobile devices. When the application starts, a useEffect hook in AppContext.tsx retrieves the stored token and validated it through the /auth/me endpoint. During this process _layout .tsx displays a session restoration indicator until the authentication status is determined. If the token is valid, the user is automatically authenticated, otherwise the application displays the login screen. 

- Explain how you access protected backend endpoints. Where do you attach the authentication token and how does your app handle invalid or expired tokens?

I used loadSleepEntries() and SleepEntry() functions in AppContext.tsx. The JWT is attached to the authorization header using the bearer authentication scheme for both GET and POST requests. When the backend returns an HTTP 401 response, the application attempts to clear the authentication state and stored token through the logout function, directing the user back to the login screen. After a successful POST request, the newly created sleep entry is added directly to the shared state without making an additional GET request. 

- Describe one challenge you encountered while implementing authentication, session management, or protected API access. Explain how you resolved the issue.

Once challenge i faced during the functional testing was that the application remained stuck on the session restoration screen when the backend server was unavailable. I identified that the network request to validate the stored JWT could remain pending, preventing the session restoration process from completing. I resolved this issue by implementing a five-second request timeout using AbortController and ensuring that the isRestoring state was reset in the finally block. After implementing the correction, I repeated the test and verified that the application returned to the Login screen instead of remaining stuck.

- Choose one commit from your Git history that represents meaningful progress in this assignment. Include the commit message and explain what was implemented in that commit.

Commit ID: 25edb19
Commit message: feat: add addSleepEntry function to AppContext for managing sleep entries

This commit represents an important milestone in the development of the application because it introduced the functionality for creating sleep entries through the authenticated backend. The addSleepEntry() function sends a POST request with the JWT, handles backend errors, and updates the shared sleep entry state using the response returned by the server. This implementation allows the Sleep Log History and Sleep Statistics screens to reflect newly added records without requiring an additional API request.