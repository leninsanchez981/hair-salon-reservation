CREATE OR REPLACE FUNCTION public.fn_audit_reservations_update()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    v_action public."AuditAction";
BEGIN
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
        OLD.user_id,
        'USER',
        'reservations',
        NEW.id,
        v_action,
        to_jsonb(OLD),
        to_jsonb(NEW)
    );

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_audit_reservations_update
AFTER UPDATE ON public.reservations
FOR EACH ROW
EXECUTE FUNCTION public.fn_audit_reservations_update();