// import { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { logout } from '../actions/userActions';
// import { jwtDecode } from 'jwt-decode'; // Correctly import jwtDecode

// const useSessionTimeout = () => {
//     const dispatch = useDispatch();
//     const userLogin = useSelector(state => state.userLoginReducer);
//     const { userInfo } = userLogin;

//     const [showModal, setShowModal] = useState(false);

//     useEffect(() => {
//         let timeout, modalTimeout;

//         if (userInfo) {
//             const token = userInfo.token;
//             const decodedToken = jwtDecode(token);
//             const expirationTime = decodedToken.exp * 1000 - 60000; // 1 minute before expiration

//             const timeRemaining = expirationTime - Date.now();

//             if (timeRemaining > 0) {
//                 modalTimeout = setTimeout(() => {
//                     setShowModal(true);
//                 }, timeRemaining - 60000); // Show modal 1 minute before session expires

//                 timeout = setTimeout(() => {
//                     dispatch(logout());
//                 }, timeRemaining);
//             } else {
//                 dispatch(logout());
//             }
//         }

//         return () => {
//             clearTimeout(timeout);
//             clearTimeout(modalTimeout);
//         };
//     }, [userInfo, dispatch]);

//     const handleCloseModal = () => {
//         setShowModal(false);
//     };

//     const handleLogout = () => {
//         setShowModal(false);
//         dispatch(logout());
//     };

//     return { showModal, handleCloseModal, handleLogout };
// };

// export default useSessionTimeout;
