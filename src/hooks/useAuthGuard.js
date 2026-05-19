import { useAuth } from '../context/AuthContext';
import { useUI }   from '../context/UIContext';

/**
 * useAuthGuard — wraps any action so it only runs when the user is logged in.
 *
 * Usage:
 *   const guard = useAuthGuard();
 *   <button onClick={guard(() => toggleFollow(userId), 'follow people')}>Follow</button>
 *
 * If the user is NOT authenticated:
 *   → Shows the LoginPromptModal with a contextual reason message.
 * If the user IS authenticated:
 *   → Runs the action normally.
 */
export function useAuthGuard() {
  const { isAuthenticated } = useAuth();
  const { promptLogin }     = useUI();

  /**
   * @param {Function} action   - the function to run if authenticated
   * @param {string}   reason   - human-readable reason shown in the prompt
   *                             e.g. "follow people", "like posts", "join rooms"
   */
  return (action, reason = 'do that') =>
    (...args) => {
      if (!isAuthenticated) {
        promptLogin(reason);
        return;
      }
      return action(...args);
    };
}












            // Learning Method ⬇️
      




// ORIGNIALLY .JSX BUT UPDATED TO JS FILE 



// import {createContext, use, useContext, useState, useEffect} from 'react';
// import Cookies from 'js-cookie'
// import { Navigate } from 'react-router-dom';

// const AuthContext = createContext();

//    export const AuthProvider = ({children}) => {
// const [user, setUser] = useState({name: 'Bolu', country: 'Nigeria'});   
        
//     const [loading, setLoading] = useState(true);

//     const [isAuthenticated, setIsAuthenticated] = useState(false);

//     // const Navigate = useNavigate();


//     useEffect(() => {
//       const savedUser = Cookies.get('user_session');
//       const checkIsAuth = Cookies.get('is_auth');
//       if (savedUser) {
//         setUser(JSON.parse(savedUser));
//       }
//       if (checkIsAuth) {
//         setIsAuthenticated(JSON.parse(checkIsAuth));
//       }
//       setLoading(false);
//     }, []);
    
//      const login = async (username, password) =>{
//       try{
//         const response = await fetch('https://dummyjson.com/auth/login',{
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json'
//           },
//           body: JSON.stringify({username, password})
//       });
//       const data = await response.json();

//       if (response.ok){
//         Cookies.set('user_session', JSON.stringify(data), { expires: 1});
//         setUser(data);
//         Cookies.set('is_auth', JSON.stringify(isAuthenticated), { expires: 1});
//         setIsAuthenticated(true);
//         return {success: true};}
//         else{
//           return {success: false, message: data.message}
//         }
//       } catch(error){
//         return {success: false, message: 'Network error'}
//       }
//      };

//       const logout = () => {
//     Cookies.remove('user_session');
//     setUser(null);
//     setIsAuthenticated(false);
//   };

//           return(
//             <AuthContext.Provider value={{user, loading, isAuthenticated, login, logout}}>
//                 { !loading &&  children}
//             </AuthContext.Provider>
//           )

//    }

//    export const useAuth = () => useContext(AuthContext);