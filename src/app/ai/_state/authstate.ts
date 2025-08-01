import { create } from 'zustand';
import { createSelectors } from './_selector';
import { Session, User } from '@supabase/supabase-js';

interface SupabaseAuth {
    user:    User;
    session: Session;
}

interface AuthStateInterface {
    user:     User | null;
    session:  Session | null;
    setUser:    (user: User | null) => void;
    setSession: (session: Session | null) => void;
}

const authState = create<AuthStateInterface>()((set) => ({
    user:    null,
    session: null,

    setUser:    (user)    => set((state) => ({ user })),
    setSession: (session) => set((state) => ({ session })),
}));

const useAuthState = createSelectors(authState);
export default useAuthState;
