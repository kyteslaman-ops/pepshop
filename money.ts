export const money=(n:number,c='USD')=>new Intl.NumberFormat('en-US',{style:'currency',currency:c}).format(n);
