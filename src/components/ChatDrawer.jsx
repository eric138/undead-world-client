import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBlocks, blockUser } from '../store/blocksSlice.js';
import {
  Drawer, Box, Tabs, Tab, Typography, TextField, IconButton, Button,
  List, ListItem, ListItemText, Menu, MenuItem, Divider, CircularProgress,
  Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { connect } from '../api/socket.js';
import { getToken } from '../api/client.js';

const CHAT_MAX_LENGTH = 280;

const ChatDrawer = ({ open, onClose }) => {
  const [tab, setTab] = useState(0); // 0 = global, 1 = zone (disabled), 2 = whispers (disabled)
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [menuMessage, setMenuMessage] = useState(null);
  const [blockTarget, setBlockTarget] = useState(null); // message being blocked
  const [blockReason, setBlockReason] = useState('');
  const listEndRef = useRef(null);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const blocks = useSelector((state) => state.blocks.list);
  const isBlocked = (uid) => blocks.some((b) => b.blocked_id === uid);

  // History on open
  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setError(null);
    const controller = new AbortController();
    const load = async () => {
      try {
        const res = await fetch('/api/chat/messages?limit=50', {
          headers: { Authorization: `Bearer ${getToken()}` },
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`History failed (${res.status})`);
        setMessages(await res.json());
        dispatch(fetchBlocks());
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [open, dispatch]);

  // Live messages while open
  useEffect(() => {
    if (!open) return;
    const socket = connect();
    const onMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };
    const onError = (err) => setError(err.message);
    socket.on('chat:message', onMessage);
    socket.on('chat:error', onError);
    return () => {
      socket.off('chat:message', onMessage);
      socket.off('chat:error', onError);
    };
  }, [open]);

  // Autoscroll
  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = draft.trim();
    if (body.length === 0 || body.length > CHAT_MAX_LENGTH) return;
    connect().emit('chat:send', { body });
    setDraft('');
  };

  const handleMenuOpen = (event, msg) => {
    setMenuAnchor(event.currentTarget);
    setMenuMessage(msg);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setMenuMessage(null);
  };

  const handleFlag = async () => {
    if (!menuMessage) return;
    await fetch(`/api/chat/messages/${menuMessage.id}/flag`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    handleMenuClose();
  };

  const handleBlockIntent = () => {
    if (!menuMessage) return;
    setBlockTarget(menuMessage);
    setBlockReason('');
    handleMenuClose();
  };

  const handleBlockConfirm = async () => {
    if (!blockTarget) return;
    await dispatch(blockUser({ userId: blockTarget.userId, reason: blockReason.trim() || undefined }));
    setBlockTarget(null);
    setBlockReason('');
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{ paper: { sx: { width: 360, display: 'flex', flexDirection: 'column' } } }}
    >
      {/* Header strip */}
      <Box sx={{ px: 2, py: 1, bgcolor: 'primary.main', color: '#fff', display: 'flex', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>Chat</Typography>
        <IconButton color="inherit" aria-label="close chat" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Channel tabs */}
      <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="fullWidth">
        <Tab label="Global" />
        <Tab label="Zone" disabled />
        <Tab label="Whispers" disabled />
      </Tabs>
      <Divider />

      {/* Messages — the majority of the drawer */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 2, py: 1 }}>
        {loading && <CircularProgress size={24} sx={{ display: 'block', mx: 'auto', mt: 2 }} />}
        {error && (
          <Typography variant="body2" color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}
        {!loading && !error && messages.length === 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            The wasteland is quiet... for now.
          </Typography>
        )}
        <List dense disablePadding>
          {messages.filter((msg) => !isBlocked(msg.userId)).map((msg) => (
            <ListItem
              key={msg.id}
              disableGutters
              secondaryAction={
                <IconButton
                  edge="end"
                  size="small"
                  aria-label="message options"
                  onClick={(e) => handleMenuOpen(e, msg)}
                >
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              }
            >
              <ListItemText
                primary={msg.body}
                secondary={msg.characterName}
                slotProps={{
                  primary: { variant: 'body2' },
                  secondary: {
                    variant: 'caption',
                    sx: { color: msg.userId === user?.id ? 'primary.main' : 'secondary.main' },
                  },
                }}
              />
            </ListItem>
          ))}
          <div ref={listEndRef} />
        </List>
      </Box>
      <Divider />

      {/* Input */}
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 1, p: 2 }}>
        <TextField
          size="small"
          fullWidth
          placeholder="Say something (don't)..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          slotProps={{ htmlInput: { maxLength: CHAT_MAX_LENGTH } }}
        />
        <Button
          type="submit"
          variant="contained"
          disabled={draft.trim().length === 0}
          sx={{ minWidth: 48, px: 0 }}
          aria-label="send message"
        >
          <SendIcon />
        </Button>
      </Box>

      {/* Per-message options */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleMenuClose}>
        <MenuItem onClick={handleFlag}>Flag message</MenuItem>
        <MenuItem onClick={handleBlockIntent}>Block {menuMessage?.characterName}</MenuItem>
      </Menu>
      {/* Block reason dialog */}
      <Dialog open={Boolean(blockTarget)} onClose={() => setBlockTarget(null)}>
        <DialogTitle>Block {blockTarget?.characterName}?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            You won't see their messages. They won't know. Admins can see the reason you give.
          </Typography>
          <TextField
            autoFocus
            fullWidth
            multiline
            rows={2}
            label="Reason (optional)"
            value={blockReason}
            onChange={(e) => setBlockReason(e.target.value)}
            slotProps={{ htmlInput: { maxLength: 280 } }}
            helperText="Only admins see this"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBlockTarget(null)}>Cancel</Button>
          <Button
            onClick={handleBlockConfirm}
            color="primary"
            variant="contained"
          >
            Block
          </Button>
        </DialogActions>
      </Dialog>
    </Drawer>
  );
};

export default ChatDrawer;