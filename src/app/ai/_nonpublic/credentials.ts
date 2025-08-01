import { env } from "process";
import { OPENAI_MODEL, OpenAICredentials } from "../type";
import addUsageForUser                     from "./credentials/addUsageForUser";

/**Secret key to bypass any limit */
const AcceptedName  = 'cdw3QK6qxceXMvYc';
const AcceptedKey   = 'PqXHoENg0PWTi7hd';
const useridDefault = '7c0cc530-1f5c-42b0-8bc8-944e31c25d57';

export const defaultCredentials :OpenAICredentials = {
    org:     '',
    key:     '',
    model:   'gpt-3.5-turbo-1106',
    canuse:          false,
    inputwordlimit:  0,
    outputwordlimit: 0,
    waitbefore:      5
}

/**
 * Returns the keys stored to this user.
 * This function should be used only inside an API route not in any components.
 * This also tells if the AI access is still available.
 */
export default async function credentials(UsedUserid :string, name?  :string, key? :string) :Promise<OpenAICredentials> {
    let userid = UsedUserid;

    if(name != undefined && key != undefined) {
        if(name == AcceptedName && key == AcceptedKey)
            return {
                org:             env.OPENAI_ORG || process.env.OPENAI_ORG as OPENAI_MODEL,
                key:             env.OPENAI_API || process.env.OPENAI_API as string,
                model:           'gpt-3.5-turbo-0125',
                canuse:          true,
                inputwordlimit:  100,
                outputwordlimit: 100,
                waitbefore:      2
            };
    }

    try {
        if(UsedUserid  == 'default')
            userid = useridDefault;
  
        const usage = await addUsageForUser( userid );
        if( usage != 'error' ) {
            let canuse = true;

        //check againts the limit
            if(usage.currentusage > usage.dailylimit ) 
                canuse = false;
            if(usage.totalusage > usage.maxlimit)
                canuse = false;
            
        //the AI access is no longer available
            if(!canuse) 
                return defaultCredentials;
            
            const credentials :OpenAICredentials = {
                org:             env.OPENAI_ORG || process.env.OPENAI_ORG as OPENAI_MODEL,
                key:             env.OPENAI_API || process.env.OPENAI_API as string,
                model:           'gpt-3.5-turbo-0125',
                canuse:          true,
                inputwordlimit:  usage.inputwordlimit,
                outputwordlimit: usage.outputwordlimit,
                waitbefore:      usage.waitbefore
            }; 
            return credentials;
        }
        return defaultCredentials;
    }
    catch(err) {
        return defaultCredentials;
    }
}
