import {apiClient} from "@/core/ApiClient.ts";
import {setAuthToken} from "@/core/authToken.ts";
import {AuthResponse} from "@/features/auth/models/authResponse.ts";

export async function login(email: string, password: string): Promise<void> {
 let response = await apiClient.post<AuthResponse>('auth/signin', {email, password});
if(response.data.token) {

    setAuthToken(response.data.token);
}
 return ;
}