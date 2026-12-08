import { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';

import { getCategoryColor, groupSkillsByCategory } from '../../utils/skills';
import AddSkillDialog from './add-skill-dialog';
import SkillCard from './skill-card';

/**
 * SkillsSection 컴포넌트 - 카테고리별로 묶은 스킬 그리드 + "스킬 추가" 버튼
 * 그리드: 모바일 1열 / 태블릿 2열 / 데스크탑 3열. 숙련도(level)는 화면에 표시하지 않는다.
 *
 * Props:
 * @param {object[]} skills - 스킬 목록 [Required]
 * @param {function} onAddSkill - ({ name, category, description }) 스킬 추가 [Required]
 *
 * Example usage:
 * <SkillsSection skills={skills} onAddSkill={handleAddSkill} />
 */
export default function SkillsSection({ skills, onAddSkill }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const groups = groupSkillsByCategory(skills);

  return (
    <Card
      component="section"
      aria-labelledby="skills-title"
      variant="outlined"
      sx={{
        bgcolor: 'var(--color-bg-primary)',
        borderColor: 'var(--color-border)',
        borderTop: '2px solid var(--color-primary)',
        borderRadius: 2,
      }}
    >
      <CardContent sx={{ p: { xs: 2, md: 4 } }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 3, gap: 1 }}
        >
          <Box component="h2" id="skills-title" sx={{ m: 0, fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
            Skills
          </Box>
          <Button
            variant="outlined"
            color="inherit"
            size="small"
            startIcon={<AddIcon />}
            onClick={() => setIsDialogOpen(true)}
          >
            스킬 추가
          </Button>
        </Stack>

        <Stack spacing={3}>
          {groups.map(([category, items], index) => {
            const color = getCategoryColor(category, index);
            return (
              <Box key={category}>
                <Box
                  component="h3"
                  sx={{
                    m: 0,
                    mb: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    fontSize: '1rem',
                  }}
                >
                  <Box
                    component="span"
                    aria-hidden
                    sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: color }}
                  />
                  {category}
                </Box>
                <Box
                  component="ul"
                  aria-label={`${category} 스킬`}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                    gap: 1.5,
                    m: 0,
                    p: 0,
                  }}
                >
                  {items.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} color={color} />
                  ))}
                </Box>
              </Box>
            );
          })}
        </Stack>
      </CardContent>

      <AddSkillDialog
        open={isDialogOpen}
        categories={groups.map(([category]) => category)}
        onClose={() => setIsDialogOpen(false)}
        onAdd={onAddSkill}
      />
    </Card>
  );
}
