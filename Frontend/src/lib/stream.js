import {StreamVideoClient} from "@stream-io/video-client";
const apiKey=import.meta.env.VITE_STREAM_API_KEY
let client=null;
export const initializeStreamClient=async(user,token)=>{

    if(client && client.user?.id===user.id)return client;
if(!apiKey)throw new Error("Stream API key is missing") 
client=new StreamVideoClient({
apiKey,
token,
user,
})
   
return client
}
export const disconnectStreamClient=async()=>{
    if(client){
        try{
            await client.disconnectUser();
            client=null;

        }
        catch(error){
            console.error("Error disconnecting Stream client:",error);
        }
    }
};

