-- Sample offers. Set real prices (price_per_person) for Safeer offers before publishing.
insert into public.offers (slug,title,destination,country,trip_type,nights,is_safeer,price_per_person,highlights,includes,excludes,itinerary,cover_color,published,sort) values
('istanbul-family','إسطنبول العائلية','إسطنبول','تركيا','family',6,true,null,
 array['6 ليالٍ','فندق 4★ قرب الترام','طيران ذهاب وعودة','مرشد عربي','مناسب للأطفال'],
 array['تذاكر الطيران ذهاباً وإياباً','6 ليالٍ في فندق 4★ مع الإفطار','النقل من المطار وإليه','جولة البوسفور','مرشد يتحدث العربية'],
 array['رسوم التأشيرة','وجبات الغداء والعشاء','المصاريف الشخصية'],
 '[{"day":"اليوم 1","title":"الوصول والاستقرار","text":"استقبال ونقل خاص إلى الفندق."},{"day":"اليوم 2","title":"قلب إسطنبول التاريخي","text":"آيا صوفيا والمسجد الأزرق مع مرشد عربي."}]',
 '#0A2540',true,1),
('trabzon-black-sea','طرابزون والبحر الأسود','طرابزون','تركيا','nature',7,true,null,
 array['7 ليالٍ','سائق خاص','جولات يومية'],array['فندق 4★ مع الإفطار','سيارة مع سائق'],array['الطيران'],'[]','#1F6F66',true,2),
('dental-istanbul','باقة زراعة أسنان','إسطنبول','تركيا','medical',5,true,null,
 array['استشارة + علاج','مترجم طبي','إقامة قرب المركز'],array['الإقامة','النقل للمواعيد','مترجم طبي'],array['الطيران'],'[]','#1E293B',true,3);

-- Make yourself admin after signing up once:
-- update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'you@example.com');
