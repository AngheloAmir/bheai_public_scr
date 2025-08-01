import crypto      from 'crypto';
import { Message } from "../../ai/type";

export interface BODY_REQUEST_RESTAPI {
    userid         :string;
    messages       :Message[];
    invitationname :string;
    invitationkey  :string;
    willUsePico    :boolean;
}

export function GetStringFrom(str: any[]): any {
  const randomValue = crypto.randomInt(0, str.length );
  return str[randomValue];
}

export const defmultiplier    = 1;
export const endmultiplier    = 1;
export const highestestran    = 1;
export const timerOnFixed     = 1;
export const defMulOnEnd      = 1;
export const defmultiplierEND = 1;
