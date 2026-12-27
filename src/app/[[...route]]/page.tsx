import {loadInitialWorkspace} from '@/lib/initial-workspace';
import Workspace from '@/components/workspace';
import {redirect} from 'next/navigation';
import {cookies, headers} from 'next/headers';
export default async function Page({params}:{params:Promise<{route?:string[]}>}){const {route}=await params;// /reviews was retired on 2026-12-20; existing links land on the Overview, which still shows the review list.
if(route?.[0]==='growth-agent'||route?.[0]==='team-home'||route?.[0]==='reviews')redirect('/');const legacy:Record<string,string>={keywords:'search',communities:'demand',agencies:'channels','hot-deals':'competitors'};if(route?.[0]==='market-research'&&route[1]&&legacy[route[1]])redirect('/market-research/'+legacy[route[1]]);const jar=await cookies();const initialLang=jar.get('loot-labs-language')?.value==='ko'?'ko':'en';const standalone=route?.[0]==='shared'||route?.[0]==='join';
/* A sidebar click is the router fetching the next route (Fetch Metadata of a fetch() call), while a tab or reload is
   a `navigate`/`document` request. In-app transitions reuse the workspace the browser already holds (module cache in
   components/workspace.tsx), so they ship a few KB instead of every record; documents still render with the data. */
const requestHeaders=await headers();const inApp=requestHeaders.get('sec-fetch-dest')==='empty'&&requestHeaders.get('sec-fetch-mode')==='cors';
const initial=standalone?undefined:inApp?{initialWorkspace:undefined,needsSession:false}:await loadInitialWorkspace();return <Workspace key={standalone&&route?route[0]:'workspace'} initialLang={initialLang} {...initial}/>;}