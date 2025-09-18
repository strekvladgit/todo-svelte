import type { TTasks } from "@/types";
import { BASE_API } from "./constants";

const checkResponse = (res: Response): Promise<TTasks[]> => {
  if(res.ok){
    return res.json();
  }

  return res.json().then(()=>{
    throw new Error('unknown error');
  })
}

export const getTasks = async (): Promise<TTasks[]> => {
  return await fetch(BASE_API).then((res: Response) => {
    return checkResponse(res);
  })
}
