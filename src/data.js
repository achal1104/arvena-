const h=(id,area,title,img,beds,baths,sq,rent,extra,status,furnished,tag)=>({id,area,title,img:`/img/${img}.jpg`,beds,baths,sq,rent,extra,status,furnished,tag});
export const homes=[
 h(1,'Dubai Marina','Cayan Tower · Marina View','interior',2,2,1280,11500,'Chiller Free','Available Now',false,'Digital Ejari'),
 h(2,'Downtown Dubai','Boulevard Point · Burj View','downtown',2,3,1410,14200,'Walk to Mall','Available Now',false),
 h(3,'Business Bay','Executive Bay · Canal Suite','bay',1,2,890,7400,'Metro Access','1st-of-Month Ready',true,'Furnished'),
 h(4,'Palm Jumeirah','Shoreline · Beachfront Residence','villa',3,4,2250,18500,'Private Club','Beach Access',false),
 h(5,'Jumeirah Village Circle','Garden Row · Townhouse','townhouse',3,4,1950,13500,'Private Terrace','Available Now',false),
 h(6,'Jumeirah Beach Residence','Beach Towers · City View','downtown',2,2,1350,12500,'Near Beach','Available Now',false),
 h(7,'Jumeirah','Palm Garden · Pool Villa','gardenvilla',4,5,3600,19500,'Shared Pool','Available Now',true,'Furnished'),
 h(8,'Dubai Marina','Waterfront Heights · Skyline View','nightskyline',1,1,820,8500,'Sea View','1st-of-Month Ready',false),
 h(9,'Al Furjan','Courtyard Residence · Pool View','residence',2,3,1240,9000,'Pool and Gym','Available Now',false)];
export const aed=n=>'AED '+Math.round(n).toLocaleString('en');
// Traditional deposit that Arvéna removes: 5 months' rent
export const deposit=x=>x.rent*5;
