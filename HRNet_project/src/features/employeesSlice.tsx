//import { createSlice, nanoid } from '@reduxjs/toolkit' // Slice and unique ID
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface initialState {
  list: boolean
}
// Initial state empty array
const initialState = {
  list: [],
}

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    addEmployee: (state, action) => {
      state.list.push(action.payload)
    },
  },
})

export const { addEmployee } = employeesSlice.actions

export const selectAllEmployees = (state) => state.employees.list // All Employee from the store

export default employeesSlice.reducer
