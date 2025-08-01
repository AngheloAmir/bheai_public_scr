import { create } from 'zustand';
import { createSelectors } from './_selector';

interface AIPropsInterface {
}

const aipropState = create<AIPropsInterface>()((set) => ({
}));
const useAIPropState = createSelectors(aipropState);
export default useAIPropState;
