export function shortestPath(edges:{from:string;to:string;weight:number}[],start:string,end:string):{path:string[];cost:number;dist:Record<string,number>};
export function schedule(jobs:{id:string;burst:number}[],method:string,quantum?:number):{segments:{id:string;start:number;end:number}[];results:{id:string;burst:number;waiting:number;turnaround:number}[];avgWaiting:number;avgTurnaround:number;total:number};
export function sortFrames(input:number[],method:string):{values:number[];active:number[];comparisons:number;moves:number}[];
export function hashBuckets(keys:string[],size:number):{buckets:string[][];collisions:number};
export function csv(rows:Record<string,string>[],headers:string[]):string;
