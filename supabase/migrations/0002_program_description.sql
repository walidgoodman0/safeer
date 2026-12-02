-- Program descriptions
alter table public.offers add column if not exists description text;

create or replace view public.offers_public as
select o.id, o.slug, o.title, o.destination, o.country, o.trip_type, o.nights, o.is_safeer,
       case when o.is_safeer then o.price_per_person else null end as price_per_person,
       o.currency, o.highlights, o.includes, o.excludes, o.itinerary, o.cover_color, o.cover_image,
       o.published, o.sort, c.name as company_name, o.description
from public.offers o left join public.companies c on c.id = o.company_id
where o.published;
grant select on public.offers_public to anon, authenticated;
