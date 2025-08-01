import { create } from 'zustand';
import { createSelectors } from './_selector';


export type Features = 'none' | 'chatai' | 'meditation' | 'notes' | 'versattips';
interface ExtraFeaturesInterface {
    whaFeatureToShow: Features;
    setWhatFeatureToShow: (feature: Features) => void;

    musicPlaying: boolean;
    setMusicPlaying: (value: boolean) => void;
}

const extraFeature = create<ExtraFeaturesInterface>()((set) => ({
    whaFeatureToShow: 'none',
    setWhatFeatureToShow: (feature: Features) => set(() => ({ whaFeatureToShow: feature })),

    musicPlaying: false,
    setMusicPlaying(value) {
        set(() => ({ musicPlaying: value }));
    },

}));
const useExtraFeature = createSelectors(extraFeature);
export default useExtraFeature;
