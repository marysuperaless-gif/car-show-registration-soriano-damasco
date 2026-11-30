const rows = [
['Miguel Santos','0917 482 1930','miguel.santos@email.com','Sorsogon City','Toyota Supra','ABC 1234','Competitor','Confirmed',2500,2500],
['Andrea Reyes','0918 302 7741','andrea.reyes@email.com','Legazpi City','Honda Civic Type R','NDE 2048','Competitor','CheckedIn',2500,2500],
['Carlo Mendoza','0920 174 6283','carlo.mendoza@email.com','Naga City','Nissan 350Z','VBC 9081','Exhibitor','Pending',1800,0],
['Sofia Cruz','0917 903 4162','sofia.reyes@email.com','Sorsogon City','Mazda MX-5','ZXC 5572','VIP','Confirmed',5000,2500],
['Gabriel Flores','0998 314 7602','gabriel.flores@email.com','Daraga, Albay','Subaru BRZ','GHT 8813','Exhibitor','CheckedIn',1800,1800],
['Isabella Garcia','0919 671 2284','isabella.g@email.com','Pili, Camarines Sur','Mitsubishi Lancer Evo IX','KLM 3190','Competitor','Confirmed',2500,1500],
['Nathaniel Ramos','0927 425 1836','nathaniel.r@email.com','Sorsogon City','Ford Mustang GT','FDR 6012','Exhibitor','Pending',1800,0],
['Camille Dela Cruz','0916 208 5439','camille.dc@email.com','Legazpi City','Toyota 86','JKA 7751','VIP','CheckedIn',5000,5000],
['Joshua Villanueva','0995 834 2710','joshua.v@email.com','Naga City','BMW M3 E46','MNB 4093','Competitor','Confirmed',2500,2500],
['Patricia Lim','0917 531 8660','patricia.lim@email.com','Sorsogon City','Volkswagen Golf GTI','PLM 2618','Exhibitor','Cancelled',1800,0],
['Enrique Bautista','0922 670 3448','enrique.b@email.com','Tabaco City','Nissan GT-R R35','QWE 1189','Competitor','CheckedIn',2500,2500],
['Bianca Aquino','0918 446 9201','bianca.aquino@email.com','Sorsogon City','Honda Civic RS','HJK 5406','VIP','Confirmed',5000,5000],
['Rafael Dominguez','0997 251 8034','rafael.d@email.com','Iriga City','Chevrolet Camaro SS','CDE 7234','Exhibitor','Pending',1800,800],
['Angela Torres','0917 362 4481','angela.t@email.com','Legazpi City','Mazda RX-7','RTY 9830','Competitor','Confirmed',2500,2500],
['Luis Fernandez','0928 530 1674','luis.fernandez@email.com','Sorsogon City','Toyota Corolla AE86','UYT 3276','Exhibitor','CheckedIn',1800,1800],
['Gabriella Navarro','0915 730 1946','gabriella.n@email.com','Naga City','Porsche 911 Carrera','BGT 4362','VIP','Pending',5000,0],
['Diego Castillo','0999 462 7018','diego.castillo@email.com','Sorsogon City','Honda S2000','VFR 8241','Competitor','Confirmed',2500,2500],
['Mikaela Ong','0916 824 3950','mikaela.ong@email.com','Daraga, Albay','Mini Cooper S','IJK 6720','Exhibitor','Pending',1800,500],
['Antonio Perez','0920 621 5073','antonio.p@email.com','Masbate City','Dodge Challenger','OPL 2059','Competitor','CheckedIn',2500,2500],
['Nicole Mercado','0917 114 6093','nicole.m@email.com','Sorsogon City','Suzuki Jimny','ASD 7193','VIP','Confirmed',5000,3000],
['Samuel Rivera','0926 947 2310','samuel.r@email.com','Legazpi City','Toyota GR Yaris','FGH 1648','Competitor','Pending',2500,0],
['Hannah Co','0918 275 6430','hannah.co@email.com','Naga City','Mercedes-Benz C63 AMG','JKL 9321','Exhibitor','Confirmed',1800,1800],
['Paolo Santiago','0998 671 3205','paolo.s@email.com','Sorsogon City','Nissan Silvia S15','ZXC 4807','Competitor','CheckedIn',2500,2500],
['Elaine Valdez','0917 845 2136','elaine.v@email.com','Pili, Camarines Sur','Hyundai Veloster N','BNM 5614','VIP','Cancelled',5000,0],
['Marco Gutierrez','0921 360 8794','marco.g@email.com','Sorsogon City','Subaru WRX STI','LKJ 8032','Exhibitor','Confirmed',1800,1800],
['Therese Abad','0919 582 3071','therese.abad@email.com','Legazpi City','Toyota Celica GT-Four','QAZ 1475','Competitor','Pending',2500,1000],
['Francis Chua','0996 148 2057','francis.ch@email.com','Naga City','Lexus RC F','WSX 6890','VIP','CheckedIn',5000,5000],
['Katrina Salazar','0917 209 7834','katrina.s@email.com','Sorsogon City','Mitsubishi Eclipse','EDC 3147','Exhibitor','Confirmed',1800,1800],
['Adrian Panganiban','0927 602 4519','adrian.p@email.com','Daraga, Albay','Ford Ranger Raptor','RFV 9265','Competitor','Pending',2500,0],
['Beatrice Sy','0918 937 1246','beatrice.sy@email.com','Sorsogon City','Audi TT RS','TGB 5802','VIP','Confirmed',5000,5000],
].map((row, index) => {
 const [participantName,contactNumber,email,address,carMakeModel,plateNumber,registrationType,status,registrationFee,amountPaid]=row
 return {id:`reg-${index+1}`,registrationNumber:`CS27-${String(2841+index).padStart(5,'0')}`,registrationDate:`2026-11-${String(24-index%10).padStart(2,'0')}`,participantName,contactNumber,email,address,carMakeModel,plateNumber,registrationType,status,registrationFee,amountPaid,paymentStatus:amountPaid===0?'Unpaid':amountPaid<registrationFee?'Partial':'Paid'}
})

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
export async function getRegistrations({ search='', type='all', status='all', page=1, pageSize=10 }={}) {
 await wait(220)
 const q=search.trim().toLowerCase()
 const filtered=rows.filter((r)=>(!q||r.participantName.toLowerCase().includes(q))&&(type==='all'||r.registrationType===type)&&(status==='all'||r.status===status))
 return {items:filtered.slice((page-1)*pageSize,page*pageSize),total:filtered.length}
}
export async function getSummary() {
 await wait(130)
 return rows.reduce((s,r)=>{s.totalRegistrations++;s.totalPayments+=r.amountPaid;s.uncollectedPayments+=Math.max(0,r.registrationFee-r.amountPaid);if(r.status==='Confirmed')s.confirmed++;if(r.status==='CheckedIn')s.checkedIn++;return s},{totalRegistrations:0,totalPayments:0,uncollectedPayments:0,confirmed:0,checkedIn:0})
}
