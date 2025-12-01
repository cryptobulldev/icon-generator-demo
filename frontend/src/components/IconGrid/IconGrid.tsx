import React from 'react';
import { Button } from '../Button/Button';
import { downloadImage } from '../../utils/downloadImage';
import {
  Container,
  TitleWrapper,
  Title,
  Grid,
  IconCard,
  IconImage,
  DownloadButtonWrapper,
} from './IconGrid.styles';
import { formatFilename } from '../../utils/formatters';
import { ERROR_MESSAGES } from '../../utils/constants';

interface IconGridProps {
  icons: string[];
  prompt: string;
}

export const IconGrid: React.FC<IconGridProps> = ({ icons, prompt }) => {
  const handleDownload = async (url: string, index: number) => {
    try {
      const filename = formatFilename(prompt, index);
      await downloadImage(url, filename);
    } catch (error) {
      console.error('Failed to download image:', error);
      alert(ERROR_MESSAGES.DOWNLOAD_FAILED);
    }
  };

  return (
    <Container>
      <TitleWrapper>
        <Title>Generated Icons</Title>
      </TitleWrapper>
      <Grid>
        {icons.map((iconUrl, index) => (
          <IconCard key={index}>
            <IconImage src={iconUrl} alt={`Icon ${index + 1}`} />
            <DownloadButtonWrapper>
              <Button
                variant="outline"
                size="medium"
                onClick={() => handleDownload(iconUrl, index)}
                fullWidth
              >
                Download PNG
              </Button>
            </DownloadButtonWrapper>
          </IconCard>
        ))}
      </Grid>
    </Container>
  );
};
