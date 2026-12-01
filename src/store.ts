import {configureStore} from '@reduxjs/toolkit'
import {type TypedUseSelectorHook, useSelector } from 'react-redux'
import listReducer from './reducers/listReducer'
import SignupReducer from './reducers/registerSlice'
import LoginReducer from './reducers/loginSlice'



const store = configureStore({
    reducer: {
        list: listReducer,
        user: SignupReducer,
        login: LoginReducer,
        



    },
     
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export default store