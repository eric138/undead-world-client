// Player blocks: personal mutes. Loaded at chat-open, filtered client-side.

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getToken } from '../api/client.js';

export const fetchBlocks = createAsyncThunk('blocks/fetch', async () => {
  const res = await fetch('/api/blocks', {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error('Failed to load blocks');
  return res.json(); // [{ blocked_id, character_name, reason, created_at }]
});

export const blockUser = createAsyncThunk('blocks/block', async ({ userId, reason }) => {
  const res = await fetch(`/api/blocks/${userId}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getToken()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(reason ? { reason } : {}),
  });
  if (!res.ok && res.status !== 201) throw new Error('Failed to block');
  return { userId };
});

export const unblockUser = createAsyncThunk('blocks/unblock', async (userId) => {
  const res = await fetch(`/api/blocks/${userId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error('Failed to unblock');
  return { userId };
});

const blocksSlice = createSlice({
  name: 'blocks',
  initialState: {
    list: [],
    status: 'idle',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlocks.fulfilled, (state, action) => {
        state.list = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchBlocks.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(blockUser.fulfilled, (state, action) => {
        // Optimistic: row detail lands on next fetchBlocks
        if (!state.list.some((b) => b.blocked_id === action.payload.userId)) {
          state.list.push({ blocked_id: action.payload.userId });
        }
      })
      .addCase(unblockUser.fulfilled, (state, action) => {
        state.list = state.list.filter((b) => b.blocked_id !== action.payload.userId);
      });
  },
});

export default blocksSlice.reducer;