import { memo } from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';

/**
 * BasicInfoCard 컴포넌트 - 프로필 사진과 기본 정보(이름/학력/전공/경력) 카드
 * 모바일에서는 세로, 태블릿 이상에서는 가로로 배치된다.
 *
 * Props:
 * @param {object} info - { name, education, major, experience, photo } [Required]
 *
 * Example usage:
 * <BasicInfoCard info={aboutMeData.basicInfo} />
 */
function BasicInfoCard({ info }) {
  const rows = [
    { label: '학력', value: info.education },
    { label: '전공', value: info.major },
    { label: '경력', value: info.experience },
  ];

  return (
    <Card
      variant="outlined"
      sx={{
        bgcolor: 'var(--color-bg-primary)',
        borderColor: 'var(--color-border)',
        borderTop: '2px solid var(--color-primary)',
        borderRadius: 2,
      }}
    >
      <CardContent
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: 'center',
          gap: { xs: 2, sm: 4 },
          p: { xs: 3, md: 4 },
        }}
      >
        <Avatar
          src={info.photo}
          alt={`${info.name} 프로필 캐릭터`}
          slotProps={{ img: { loading: 'lazy', decoding: 'async' } }}
          sx={{
            width: { xs: 120, md: 160 },
            height: { xs: 120, md: 160 },
            border: '3px solid var(--color-primary)',
            flexShrink: 0,
          }}
        />

        <Box sx={{ minWidth: 0, textAlign: { xs: 'center', sm: 'left' } }}>
          <Box
            component="h3"
            sx={{ m: 0, mb: 2, fontSize: { xs: '1.75rem', md: '2.25rem' }, lineHeight: 1.2 }}
          >
            {info.name}
          </Box>

          <Stack component="dl" spacing={1} sx={{ m: 0 }}>
            {rows.map(({ label, value }) => (
              <Stack
                key={label}
                direction={{ xs: 'column', sm: 'row' }}
                spacing={{ xs: 0, sm: 2 }}
              >
                <Box
                  component="dt"
                  sx={{
                    minWidth: 48,
                    fontWeight: 700,
                    color: 'var(--color-primary-dark)',
                  }}
                >
                  {label}
                </Box>
                <Box component="dd" sx={{ m: 0, overflowWrap: 'anywhere' }}>
                  {value}
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
}

export default memo(BasicInfoCard);
