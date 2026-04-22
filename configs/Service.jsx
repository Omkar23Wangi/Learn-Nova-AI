import axios from "axios";

const youtube_url = 'https://www.googleapis.com/youtube/v3/search';

const getVideos = async (query, language = 'en') => {
  const languageToRegion = {
    'hi': 'IN',
    'mr': 'IN',
    'kn': 'IN',
    'en': 'US',
    'es': 'ES',
    'fr': 'FR',
    'de': 'DE',
    'ja': 'JP',
    'ko': 'KR',
    'zh': 'CN',
    'pt': 'PT',
    'ru': 'RU',
    'ar': 'SA'
  };

  const regionCode = languageToRegion[language] || 'US';

  const params = {
    part: 'snippet',
    q: query,
    maxResults: 1,
    type: 'video',
    relevanceLanguage: language,
    regionCode: regionCode,
    key: process.env.NEXT_PUBLIC_YOUTUBE_KEY,
  };
  
  try {
    const resp = await axios.get(youtube_url, { params });
    return resp.data.items;
  } catch (error) {
    console.error('Error fetching videos:', error);
    return [];
  }
};

export default {
  getVideos,
};