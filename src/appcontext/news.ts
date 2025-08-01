import { create } from 'zustand';
import { createSelectors } from './_selector';

interface NewsInfoInterface {
    news: {
        text    :string;
        image   :string;
        created :string;
    }
    setNews: (text :string, image :string, create :string) => void
}

const newsState = create<NewsInfoInterface>()((set) => ({
    news: {
        text    : '',
        image   : '',
        created : '',
    },
    setNews(text, image, create) {
        set((state) => ({ news: {
            ...state.news,
             text,
             image,
             create
        } }));
    }

}));
const useNewsState = createSelectors(newsState);
export default useNewsState;
