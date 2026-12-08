import { useState } from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

const EMPTY_FORM = { name: '', category: '', description: '' };

/**
 * AddSkillDialog 컴포넌트 - 스킬 추가 입력창
 *
 * Props:
 * @param {boolean} open - 열림 여부 [Required]
 * @param {string[]} categories - 선택 가능한 기존 카테고리 [Required]
 * @param {function} onClose - 닫기 [Required]
 * @param {function} onAdd - ({ name, category, description }) 추가 [Required]
 *
 * Example usage:
 * <AddSkillDialog open={open} categories={['Frontend']} onClose={close} onAdd={add} />
 */
export default function AddSkillDialog({ open, categories, onClose, onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const isValid = form.name.trim() !== '' && form.category.trim() !== '';

  const handleClose = () => {
    setForm(EMPTY_FORM);
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;
    onAdd({
      name: form.name.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
    });
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <form onSubmit={handleSubmit}>
        <DialogTitle>스킬 추가</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="기술명"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              autoFocus
            />
            {/* 기존 카테고리를 고르거나 새 카테고리를 직접 입력 */}
            <Autocomplete
              freeSolo
              options={categories}
              inputValue={form.category}
              onInputChange={(_e, value) => setForm((prev) => ({ ...prev, category: value }))}
              renderInput={(params) => <TextField {...params} label="카테고리" required />}
            />
            <TextField
              label="간단한 설명 (툴팁에 표시)"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              multiline
              minRows={2}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} color="inherit">
            취소
          </Button>
          <Button type="submit" variant="contained" disabled={!isValid}>
            추가
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
