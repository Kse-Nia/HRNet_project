import { createSlice, nanoid } from '@reduxjs/toolkit' // Slice and unique ID

// Initial state empty array
const initialState = {
  list: [],
}

/* const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    addEmployee: (state, action) => {
      state.list.push(action.payload)
    },
  },
}) */

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    addEmployee: {
      // Add id before reducer get all employees
      prepare(employee) {
        return { payload: { ...employee, id: nanoid() } }
      },
      reducer(state, action) {
        state.list.push(action.payload)
      },
    },
  },
})

export const { addEmployee } = employeesSlice.actions

export const selectAllEmployees = (state) => state.employees.list // All Employee from the store

export default employeesSlice.reducer
