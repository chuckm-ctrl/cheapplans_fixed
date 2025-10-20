export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
import { NextRequest, NextResponse } from 'next/server';
type Body = { zip: string; age: number; householdSize: number; income?: number; zeroOnly?: boolean; };
type Plan = { planId: string; planName: string; netMonthlyPremium: number; deductible?: number; oopMax?: number; network?: string; reasons?: string[]; officialUrl: string; };
function explainers(p: Plan): string[] { const out: string[] = []; if (p.netMonthlyPremium===0) out.push('Subsidy covers premium'); if ((p.deductible||0)>7000) out.push('High deductible = lower premium'); return out; }
function mk(name:string,net:number,ded:number,oop:number,network:string,body:Body):Plan{const planId=name.toLowerCase().replace(/\s+/g,'-')+'-'+body.zip;return{planId,planName:name,netMonthlyPremium:Math.round(net),deductible:ded,oopMax:oop,network,officialUrl:`https://www.healthcare.gov/see-plans/#/?zip=${body.zip}`};}
export async function POST(req:NextRequest){const body=await req.json() as Body;if(!body.zip)return NextResponse.json({error:'Missing ZIP'},{status:400});const zeroEligible=!!body.income&&body.income<30000;const plans=[mk('Bronze Basic',zeroEligible?0:30,9000,9500,'HMO',body),mk('Silver Saver',zeroEligible?5:50,6000,8500,'EPO',body),mk('Gold Choice',80,4000,7000,'PPO',body)].map(p=>({...p,reasons:explainers(p)}));return NextResponse.json({profile:body,plans:plans.slice(0,3)});}
