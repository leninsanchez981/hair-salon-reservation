CREATE OR REPLACE FUNCTION public.fn_audit_reservation_cancellations()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    v_user_id INTEGER;
BEGIN
    SELECT r.user_id
    INTO v_user_id
    FROM public.reservations r
    WHERE r.id = NEW.reservation_id;

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'User associated with cancellation was not found';
    END IF;

    INSERT INTO public.audit_logs (
        user_id,
        actor_type,
        table_name,
        record_id,
        action,
        old_values,
        new_values
    )
    VALUES (
        v_user_id,
        'USER',
        'reservation_cancellations',
        NEW.id,
        'INSERT'::public."AuditAction",
        NULL,
        to_jsonb(NEW)
    );

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_audit_reservation_cancellations_insert
AFTER INSERT ON public.reservation_cancellations
FOR EACH ROW
EXECUTE FUNCTION public.fn_audit_reservation_cancellations();
