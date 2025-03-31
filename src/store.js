// import {createStore, applyMiddleware} from 'redux'
// import { composeWithDevTools} from 'redux-devtools-extension'
// import thunk from 'redux-thunk';
// import allReducers from './reducers/index'

// const middleware = [thunk]

// const userInfoFromStorage = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null

// let initialState = {
//     userLoginReducer: { userInfo: userInfoFromStorage }
// }

// const store = createStore(allReducers, initialState, composeWithDevTools(applyMiddleware(...middleware)))

// export default store

import { configureStore } from '@reduxjs/toolkit';
import allReducers from './reducers/index';

const userInfoFromStorage = localStorage.getItem('userInfo') 
  ? JSON.parse(localStorage.getItem('userInfo')) 
  : null;

const initialState = {
  userLoginReducer: { userInfo: userInfoFromStorage }
};

const store = configureStore({
  reducer: allReducers,
  preloadedState: initialState,
  // No need to manually add thunk; it's included by default
});

export default store;

