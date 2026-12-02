
const G=[['I','El Pago',1586,1790,'¿Por qué un lugar puede tomar su nombre de una frase como «ved arrecifes aquí»?','Dibujá el mapa del pago como lo imaginás, con el río y el fortín.'],
['II','La tierra y su gente',1791,1879,'¿Qué cambia cuando una tierra pasa de una familia a otra?','Armá un árbol con los nombres que aparecen en esta sala (betlemitas, Saavedra, Molina, Urioste).'],
['III','Llega el tren',1880,1884,'¿Por qué un pueblo puede nacer junto a una estación?','Escribí la carta de un viajero imaginario que llegó en uno de los primeros trenes.'],
['IV','El pueblo se levanta',1885,1931,'¿Qué traen consigo las personas cuando migran?','Entrevistá a un familiar sobre de qué lugar vino su familia y marcalo en un mapa.'],
['V','Dos almas',1932,1961,'¿Qué significa que un pueblo tenga «dos almas»?','Dibujá un lugar de tu barrio que une y otro que separa, como lo hacían las vías.'],
['VI','Lo que quedó',1962,2011,'¿Por qué una bandera puede representar a toda una provincia?','Diseñá una bandera para tu curso y explicá cada color.']];
const m=document.getElementById('m');G.forEach(g=>{const s=document.createElement('section'),h=document.createElement('h2');h.textContent='Sala '+g[0]+' · '+g[1]+' ('+g[2]+'–'+g[3]+')';s.append(h);const u=document.createElement('ul');HITOS.filter(x=>x.anio>=g[2]&&x.anio<=g[3]).forEach(x=>{const l=document.createElement('li'),b=document.createElement('b');b.textContent=x.anio+' · '+x.titulo+'. ';l.append(b,x.descripcion);u.append(l)});s.append(u);
[['Para conversar',g[4]],['Actividad',g[5]]].forEach(([a,b])=>{const d=document.createElement('div');d.className='q';const t=document.createElement('b');t.textContent=a+': ';d.append(t,b);s.append(d)});for(let i=0;i<4;i++){const l=document.createElement('div');l.className='ln';s.append(l)}m.append(s)});

document.getElementById('im').addEventListener('click',()=>print());
