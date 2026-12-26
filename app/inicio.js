// Liga o app depois que todos os jogos se registraram
const hot=window.claude?.hot
hot?.snapshot?.(()=>({S,cur,pos}))
carregaImg().then(()=>hot?.ready?hot.ready(inicia):inicia(hot?.data))
