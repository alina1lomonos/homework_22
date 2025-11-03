import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchRandomQuote = createAsyncThunk(
  "quote/fetchRandomQuote",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(
        "https://6907e8afb49bea95fbf1dd61.mockapi.io/quotes"
      );

      let item = null;
      if (Array.isArray(data)) {
        item = data.length
          ? data[Math.floor(Math.random() * data.length)]
          : null;
      } else {
        item = data;
      }

      if (!item) {
        return rejectWithValue("No quote returned from API");
      }

      const text =
        item.quote ||
        item.text ||
        item.q ||
        item.content ||
        item.body ||
        item.description ||
        null;

      const author =
        item.author || item.a || item.by || item.source || "Unknown";

      if (!text) {
        return { text: JSON.stringify(item), author };
      }

      return { text, author };
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch quote");
    }
  }
);

const quoteSlice = createSlice({
  name: "quote",
  initialState: {
    text: "",
    author: "",
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRandomQuote.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchRandomQuote.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.text = action.payload.text;
        state.author = action.payload.author;
        state.error = null;
      })
      .addCase(fetchRandomQuote.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default quoteSlice.reducer;
