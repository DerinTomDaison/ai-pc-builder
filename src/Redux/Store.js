
import { configureStore } from '@reduxjs/toolkit'
import hardwareReducer from './Slice/hardwareSlice'

export const store = configureStore({
  reducer: {
    hardwareReducer
  }
})
