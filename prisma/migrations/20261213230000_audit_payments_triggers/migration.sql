CREATE OR REPLACE FUNCTION public.fn_audit_payments()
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

    IF TG_OP = 'INSERT' THEN
        v_action := 'INSERT'::public."AuditAction";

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
            'payments',
            NEW.id,
            v_action,
            NULL,
            to_jsonb(NEW)
        );

        RETURN NEW;
    END IF;

    v_action := 'UPDATE'::public."AuditAction";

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
        'payments',
        NEW.id,
        v_action,
        to_jsonb(OLD),
        to_jsonb(NEW)
    );

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_audit_payments_insert
AFTER INSERT ON public.payments
FOR EACH ROW
EXECUTE FUNCTION public.fn_audit_payments();

CREATE TRIGGER trg_audit_payments_update
AFTER UPDATE ON public.payments
FOR EACH ROW
EXECUTE FUNCTION public.fn_audit_payments();
