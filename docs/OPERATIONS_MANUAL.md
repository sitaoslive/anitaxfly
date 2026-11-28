# OPERATIONS MANUAL — PROTOCOLO OPERATIVO DIARIO

## 1. Principios de Seguridad Operacional
- Ningún algoritmo, pronóstico meteorológico ni asistente de IA autoriza un despegue en Skyfly ni una práctica en pista.
- Todo colaborador con documento obligatorio vencido queda automáticamente no elegible en asignaciones hasta renovar y aprobar su documento.
- Toda suspensión de sede o voladero requiere registro de motivo, responsable y plan de atención a reservas afectadas.

## 2. Rutina Diaria (Coordinación Operativa)
1. **07:00 a. m. COT:** Revisar el **Centro de Atención** (`/admin`) y condiciones meteorológicas informativas por voladero activo.
2. **08:00 a. m. COT:** Confirmar en `/admin/calendario` que todas las reservas del día tengan instructor, moto o piloto aceptado.
3. **Durante la jornada:** Pilotos registran llegada, checklist y vuelo completado/cancelado en **Skyfly Pilot OS** (`/pilot`); instructores registran asistencia y evaluaciones en **Instructor OS** (`/instructor`).
4. **Cierre del día:** Verificar entregas audiovisuales pendientes (`media_assets`), novedades de mantenimiento de flota e incidentes reportados.

## 3. Protocolo ante Incidentes o Clima Adverso
1. Marcar inmediatamente la franja o voladero en estado `weather_review` o `suspended`.
2. Detener nuevas reservas en tiempo real.
3. Ejecutar flujo de contingencia (notificar clientes afectados, ofrecer reprogramación prioritaria o devolución según política vigente).
4. Documentar incidente en registro confidencial restringido (`operational_incidents`) con acciones correctivas.
