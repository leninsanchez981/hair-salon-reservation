CREATE OR REPLACE FUNCTION public.fn_audit_reservations_update()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    v_user_id INTEGER;
    v_action public."AuditAction";
BEGIN
    SELECT id
    INTO v_user_id
    FROM public.users
    WHERE email = 'system@hair-salon.local'
      AND deleted_at IS NULL;

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Active SYSTEM user was not found';
    END IF;

    IF OLD.deleted_at IS NULL AND NEW.deleted_at IS NOT NULL THEN
        v_action := 'SOFT_DELETE'::public."AuditAction";
    ELSE
        v_action := 'UPDATE'::public."AuditAction";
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
        'SYSTEM',
        'reservations',
        NEW.id,
        v_action,
        to_jsonb(OLD),
        to_jsonb(NEW)
    );

    RETURN NEW;
END;
$$;


CREATE OR REPLACE FUNCTION public.fn_audit_reservation_cancellations()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    v_user_id INTEGER;
BEGIN
    SELECT id
    INTO v_user_id
    FROM public.users
    WHERE email = 'system@hair-salon.local'
      AND deleted_at IS NULL;

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Active SYSTEM user was not found';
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
        'SYSTEM',
        'reservation_cancellations',
        NEW.id,
        'INSERT'::public."AuditAction",
        NULL,
        to_jsonb(NEW)
    );

    RETURN NEW;
END;
$$;