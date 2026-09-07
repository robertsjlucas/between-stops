-- Add passenger cancellation to tour analytics.

alter table public.tour_analytics_events
drop constraint if exists tour_analytics_events_event_type_check;

alter table public.tour_analytics_events
add constraint tour_analytics_events_event_type_check
check (
  event_type in (
    'tour_started',
    'tour_completed',
    'tour_cancelled',
    'recommendation_clicked'
  )
);

drop index if exists public.tour_analytics_once_per_journey_idx;

create unique index tour_analytics_once_per_journey_idx
on public.tour_analytics_events (
  event_type,
  journey_id
)
where
  journey_id is not null
  and event_type in (
    'tour_started',
    'tour_completed',
    'tour_cancelled'
  );

create or replace function public.record_tour_analytics_event(
  p_event_type text,
  p_experience_id uuid,
  p_journey_id uuid default null,
  p_recommendation_id uuid default null,
  p_device_token uuid default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_event_type not in (
    'tour_started',
    'tour_completed',
    'tour_cancelled',
    'recommendation_clicked'
  ) then
    raise exception 'Unsupported analytics event.';
  end if;

  if not exists (
    select 1
    from public.experiences
    where id = p_experience_id
  ) then
    raise exception 'Tour not found.';
  end if;

  if
    p_event_type = 'recommendation_clicked'
    and p_recommendation_id is null
  then
    raise exception 'Recommendation required.';
  end if;

  insert into public.tour_analytics_events
    (
      event_type,
      experience_id,
      recommendation_id,
      journey_id,
      user_id,
      device_token
    )
  values
    (
      p_event_type,
      p_experience_id,
      p_recommendation_id,
      p_journey_id,
      auth.uid(),
      p_device_token
    )
  on conflict (event_type, journey_id)
  where
    journey_id is not null
    and event_type in (
      'tour_started',
      'tour_completed',
      'tour_cancelled'
    )
  do nothing;
end;
$$;

revoke all
on function public.record_tour_analytics_event(
  text,
  uuid,
  uuid,
  uuid,
  uuid
)
from public;

grant execute
on function public.record_tour_analytics_event(
  text,
  uuid,
  uuid,
  uuid,
  uuid
)
to anon, authenticated;
