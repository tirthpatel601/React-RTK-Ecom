import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProduct =createAsyncThunk('products',async()=>{
    const response =await fetch("https://dummyjson.com/products");
    const  jsonrespose = await response.json();
    return jsonrespose.products
})

const initialState ={
    items :[],
    status : undefined,
    error :null
    
}

const productSlice=createSlice({
    name :"productSlice",
    initialState,
    extraReducers:(bill)=>{
        bill.addCase(fetchProduct.fulfilled,(state,action)=>{
            state.status ="Succeeded",
            state.items  = action.payload
        })
    }
})



export default productSlice.reducer