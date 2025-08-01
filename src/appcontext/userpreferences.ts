import { create } from 'zustand';
import { createSelectors } from './_selector';

interface UserPreferencesInterface {
    inivitationCode: {
        name: string;
        key : string;
    }
    setInvitationCode: (name: string, key: string) => void;
}

const userPrefState = create<UserPreferencesInterface>()((set) => ({
   inivitationCode: {
       name: '',
       key:  ''
   },

    setInvitationCode: (name: string, key: string) => 
        set(() => ({ inivitationCode: { name, key } })),
}));

const useUserPrefState = createSelectors(userPrefState);
export default useUserPrefState;
