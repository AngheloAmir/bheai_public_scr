import { supabase } from "./lib/createClient";
import { Session, User } from '@supabase/supabase-js';

interface SupabaseAuth {
    user:    User    | null;
    session: Session | null;
}

export async function SignInAnonymously() :Promise< SupabaseAuth | 'error'>{
    const result  = await GetUser();
    if(result == 'error') {
        const { data, error } = await supabase.auth.signInAnonymously()
        if(error) 
            return 'error';
        
        else {
            //console.log('Thank You! You are now signed in as Anonymously');
            return {
                user:   data.user,
                session: data.session
            };
        }
    }
    
    else {
        //console.log('Thank You! You are signed in as Anonymously');
        return {
            user:    result.user,
            session: result.session
        };
    }
}

// export async function SignInAsDefaultUser() {
//     const email    = "defaultuser@default.com";
//     const password = "123456789";
//     const { error, data } = await supabase.auth.signInWithPassword({
//         email,
//         password
//     });

//     if (error) {
//         console.error("Error signing in:", error.message);
//     }
// }

export async function GetUser() :Promise<SupabaseAuth | 'error'> {
    const session = await supabase.auth.getSession();
    if(session.error) 
        return 'error';
    
    const { data, error } = await supabase.auth.getUser();   
    if(error) 
        return 'error';

    return {
        user:    data.user,
        session: session.data.session
    }
}

export const SignOut = async () => {
    console.log('Thank you! You are signed out!');
    await supabase.auth.signOut();
}

export const Register = async (email :string, password :string) :Promise<{error :any, data :any}> => {
    console.log(`${window.location.origin}`);
      const { error, data } = await supabase.auth.signUp({
        email, password, options: {
          emailRedirectTo: `${window.location.origin}/register`
        }
      });
      if(error)
        return { error, data: false }
      else
        return { error: false, data }
}

//==================================================================================================
export default async function AddAnomyousUserAcceptedTerms(name :string) {
    const { data, error } = await supabase
    .from('englishhelpers_anonymous_users')
    .insert({
        name: name,
    })
}
