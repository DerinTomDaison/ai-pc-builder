import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import commonAPI from '../../Services/commonAPI'

export const fetchHardware = createAsyncThunk(
  'hardware/fetchHardware',
  async () => {
    const categories = [
      'processors',
      'graphicsCards',
      'ram',
      'motherboards',
      'storage',
      'powerSupplies',
      'cabinets',
      'coolers'
    ]

    const results = await Promise.all(
      categories.map(category => commonAPI.get(`/${category}`))
    )

    return results.flatMap(result => result.data)
  }
)

const hardwareSlice = createSlice({
  name: 'hardware',

  initialState: {
    products: []
  },

  reducers: {},

  extraReducers: builder => {
    builder.addCase(fetchHardware.fulfilled, (state, action) => {
      state.products = action.payload
    })
  }
})
export default hardwareSlice.reducer