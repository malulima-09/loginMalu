//arquivo renomeado para: proxy.ts(na raiz do projeto)
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest){
    const logged = request.cookies.get('logged')?.value;
    
    // se não tiver logado e tentar entrar no dashboard
    if(!logged && request.nextUrl.pathname.startsWith('/dashboard')){
        return NextResponse.redirect(new URL('/', request.url));
}

//se já estiver logado e tentar ir pra tela de login(/)
 if(logged && request.nextUrl.pathname ==='/'){
    return NextResponse.redirect(new URL('/dashboard', request.url));
 }

 return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/'] //monitora as rotas 
};