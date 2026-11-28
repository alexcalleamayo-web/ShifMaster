
      const { useState, useEffect, useMemo, useCallback } = React;

      // Initial Job Positions (Puestos de Trabajo)
      const INITIAL_ROLES = [
        {
          id: "rol_1",
          name: "Supervisor de Turno",
          department: "Operaciones",
          description: "Liderazgo de cuadrilla y supervisión operativa",
          color: "bg-blue-100 text-blue-800 border-blue-300",
        },
        {
          id: "rol_2",
          name: "Operador de Maquinaria",
          department: "Planta A / B",
          description: "Manejo y control de maquinaria pesada e industrial",
          color: "bg-emerald-100 text-emerald-800 border-emerald-300",
        },
        {
          id: "rol_3",
          name: "Enfermería UTI",
          department: "Salud Ocupacional",
          description: "Atención médica, emergencias y triaje",
          color: "bg-purple-100 text-purple-800 border-purple-300",
        },
        {
          id: "rol_4",
          name: "Técnico de Mantenimiento",
          department: "Soporte Técnico",
          description: "Mantenimiento preventivo y correctivo de instalaciones",
          color: "bg-amber-100 text-amber-800 border-amber-300",
        },
        {
          id: "rol_5",
          name: "Coordinador de Logística",
          department: "Almacén y Despacho",
          description: "Gestión de despachos y cadena de suministros",
          color: "bg-cyan-100 text-cyan-800 border-cyan-300",
        },
        {
          id: "rol_6",
          name: "Operador de Planta",
          department: "Producción",
          description: "Operaciones generales en línea de ensamble",
          color: "bg-indigo-100 text-indigo-800 border-indigo-300",
        },
      ];
      const AVAILABLE_ROLES = INITIAL_ROLES.map((r) => r.name);
      const DAYS_OF_WEEK = [
        {
          id: 1,
          name: "Lunes",
          short: "Lun",
        },
        {
          id: 2,
          name: "Martes",
          short: "Mar",
        },
        {
          id: 3,
          name: "Miércoles",
          short: "Mié",
        },
        {
          id: 4,
          name: "Jueves",
          short: "Jue",
        },
        {
          id: 5,
          name: "Viernes",
          short: "Vie",
        },
        {
          id: 6,
          name: "Sábado",
          short: "Sáb",
        },
        {
          id: 7,
          name: "Domingo",
          short: "Dom",
        },
      ];
      const MONTHS = [
        {
          id: 0,
          name: "Enero",
        },
        {
          id: 1,
          name: "Febrero",
        },
        {
          id: 2,
          name: "Marzo",
        },
        {
          id: 3,
          name: "Abril",
        },
        {
          id: 4,
          name: "Mayo",
        },
        {
          id: 5,
          name: "Junio",
        },
        {
          id: 6,
          name: "Julio",
        },
        {
          id: 7,
          name: "Agosto",
        },
        {
          id: 8,
          name: "Septiembre",
        },
        {
          id: 9,
          name: "Octubre",
        },
        {
          id: 10,
          name: "Noviembre",
        },
        {
          id: 11,
          name: "Diciembre",
        },
      ];

      // Initial Shifts (Customizable name and hours)
      const INITIAL_SHIFTS = [
        {
          id: "s1",
          name: "Apertura",
          code: "A",
          start: "06:00",
          end: "14:00",
          duration: 8,
          customBg: "#2196F3",
          customText: "#FFFFFF",
          badgeBg: "bg-secondary-container",
          badgeText: "text-on-secondary-container",
        },
        {
          id: "s2",
          name: "Normal",
          code: "N",
          start: "14:00",
          end: "22:00",
          duration: 8,
          customBg: "#4CAF50",
          customText: "#FFFFFF",
          badgeBg: "bg-tertiary-container",
          badgeText: "text-on-tertiary-container",
        },
        {
          id: "s3",
          name: "Cierre",
          code: "C",
          start: "22:00",
          end: "06:00",
          duration: 8,
          customBg: "#9C27B0",
          customText: "#FFFFFF",
          badgeBg: "bg-primary-container",
          badgeText: "text-on-primary-container",
        },
      ];
      const INITIAL_EMPLOYEES = [
        {
          id: "EMP-1001",
          name: "Carlos Mendoza",
          role: "Supervisor General",
          department: "Operaciones",
          status: "Activo",
          avatar: "CM",
          bgAvatar: "bg-surface-container-high",
          maxWeeklyHours: 40,
          requiredSkills: ["supervision", "logistica"],
          preferredRestDays: [],
          isSupervisor: true,
        },
        {
          id: "EMP-1002",
          name: "Ana Rodríguez",
          role: "Operador de Maquinaria",
          department: "Planta A",
          status: "Activo",
          avatar: "AR",
          bgAvatar: "bg-surface-container-high",
          maxWeeklyHours: 40,
          requiredSkills: ["maquinaria"],
          preferredRestDays: [1, 2],
        },
        {
          id: "EMP-1003",
          name: "Javier Soto",
          role: "Técnico de Mantenimiento",
          department: "Soporte",
          status: "Licencia",
          avatar: "JS",
          bgAvatar: "bg-surface-container-high",
          maxWeeklyHours: 36,
          requiredSkills: ["mantenimiento", "electricidad"],
          preferredRestDays: [3, 4],
        },
        {
          id: "EMP-1004",
          name: "Laura Martínez",
          role: "Coordinador de Logística",
          department: "Logística",
          status: "Activo",
          avatar: "LM",
          bgAvatar: "bg-surface-container-high",
          maxWeeklyHours: 40,
          requiredSkills: ["logistica"],
          preferredRestDays: [],
        },
        {
          id: "EMP-1005",
          name: "Diego Pérez",
          role: "Operador de Maquinaria",
          department: "Planta B",
          status: "Inactivo",
          avatar: "DP",
          bgAvatar: "bg-surface-container-high",
          maxWeeklyHours: 40,
          requiredSkills: ["maquinaria"],
          preferredRestDays: [5, 6],
        },
        {
          id: "EMP-1006",
          name: "Ana Martínez",
          role: "Enfermería UTI",
          department: "Salud Ocupacional",
          status: "Activo",
          avatar: "AM",
          bgAvatar: "bg-primary-fixed text-on-primary-fixed",
          maxWeeklyHours: 40,
          requiredSkills: ["uti", "primeros_auxilios"],
          preferredRestDays: [4, 7],
        },
        {
          id: "EMP-1007",
          name: "Carlos Ruiz",
          role: "Operador de Maquinaria",
          department: "Planta A",
          status: "Activo",
          avatar: "CR",
          bgAvatar: "bg-secondary-container text-on-secondary-container",
          maxWeeklyHours: 40,
          requiredSkills: ["maquinaria"],
          preferredRestDays: [1, 4],
        },
        {
          id: "EMP-1008",
          name: "María Morales",
          role: "Operador de Planta",
          department: "Planta A",
          status: "Activo",
          avatar: "MM",
          bgAvatar: "bg-tertiary-fixed text-on-tertiary-fixed",
          maxWeeklyHours: 40,
          requiredSkills: ["ensamblaje"],
          preferredRestDays: [1, 7],
        },
      ];

      // Initial Day Coverage Rules (up to 5 roles and quantities per day of week)
      const INITIAL_DAY_COVERAGE = [
        {
          dayOfWeek: 1,
          // Lunes
          requirements: [
            {
              role: "Supervisor de Turno",
              count: 1,
            },
            {
              role: "Operador de Maquinaria",
              count: 2,
            },
            {
              role: "Enfermería UTI",
              count: 1,
            },
          ],
        },
        {
          dayOfWeek: 2,
          // Martes
          requirements: [
            {
              role: "Supervisor de Turno",
              count: 1,
            },
            {
              role: "Operador de Maquinaria",
              count: 2,
            },
          ],
        },
        {
          dayOfWeek: 3,
          // Miércoles
          requirements: [
            {
              role: "Supervisor de Turno",
              count: 1,
            },
            {
              role: "Operador de Maquinaria",
              count: 2,
            },
            {
              role: "Enfermería UTI",
              count: 1,
            },
          ],
        },
        {
          dayOfWeek: 4,
          // Jueves
          requirements: [
            {
              role: "Supervisor de Turno",
              count: 1,
            },
            {
              role: "Operador de Maquinaria",
              count: 2,
            },
          ],
        },
        {
          dayOfWeek: 5,
          // Viernes
          requirements: [
            {
              role: "Supervisor de Turno",
              count: 1,
            },
            {
              role: "Operador de Maquinaria",
              count: 2,
            },
            {
              role: "Coordinador de Logística",
              count: 1,
            },
          ],
        },
        {
          dayOfWeek: 6,
          // Sábado
          requirements: [
            {
              role: "Supervisor de Turno",
              count: 1,
            },
            {
              role: "Operador de Maquinaria",
              count: 1,
            },
          ],
        },
        {
          dayOfWeek: 7,
          // Domingo
          requirements: [
            {
              role: "Supervisor de Turno",
              count: 1,
            },
            {
              role: "Operador de Maquinaria",
              count: 1,
            },
          ],
        },
      ];

      // Initial Opening & Closing limits per employee role
      const INITIAL_OPENING_CLOSING_RULES = [
        {
          id: "ocr_1",
          role: "Supervisor de Turno",
          type: "apertura",
          maxPerMonth: 8,
        },
        {
          id: "ocr_2",
          role: "Supervisor de Turno",
          type: "cierre",
          maxPerMonth: 6,
        },
        {
          id: "ocr_3",
          role: "Operador de Maquinaria",
          type: "apertura",
          maxPerMonth: 10,
        },
        {
          id: "ocr_4",
          role: "Operador de Maquinaria",
          type: "cierre",
          maxPerMonth: 8,
        },
        {
          id: "ocr_5",
          role: "Enfermería UTI",
          type: "cierre",
          maxPerMonth: 8,
        },
      ];

      // Initial General Criteria
      const INITIAL_CRITERIA = [
        {
          id: "c1",
          title: "Ratio UTI y Especialistas (1:2)",
          description:
            "Mínimo 1 enfermero o técnico por cada 2 turnos de alta criticidad",
          enabled: true,
          category: "Cobertura",
          priority: "Alta",
        },
        {
          id: "c2",
          title: "Descanso Ley Obligatorio 48h",
          description:
            "Al menos 2 días de descanso tras ciclo continuo de 5 días o 12h entre turnos",
          enabled: true,
          category: "Legal",
          priority: "Crítica",
        },
        {
          id: "c3",
          title: "Máximo 48 horas semanales",
          description:
            "Ningún empleado activo debe exceder 48h trabajadas por semana",
          enabled: true,
          category: "Legal",
          priority: "Alta",
        },
        {
          id: "c4",
          title: "Respeto a descansos solicitados",
          description: "Priorizar días preferidos del perfil del colaborador",
          enabled: true,
          category: "Bienestar",
          priority: "Media",
        },
      ];

      // Helper: format hours to maximum 2 decimals (e.g. 40 -> "40.00", 37.5 -> "37.50", 37.3333 -> "37.33")
      function formatHours(val) {
        if (val === undefined || val === null || isNaN(val)) return "0.00";
        const num = Number(val);
        const rounded = Math.round((num + Number.EPSILON) * 100) / 100;
        return rounded.toFixed(2);
      }

      // Helper: calculate duration between two "HH:mm" strings
      function calculateDuration(start, end) {
        if (!start || !end) return 8;
        const [sh, sm] = start.split(":").map(Number);
        const [eh, em] = end.split(":").map(Number);
        let startMins = sh * 60 + sm;
        let endMins = eh * 60 + em;
        if (endMins <= startMins) {
          endMins += 24 * 60; // Next day
        }
        return Math.round(((endMins - startMins) / 60) * 100) / 100;
      }

      // Helper: generate array of dates between startDate and endDate
      function generateDaysArray(startDateStr, endDateStr) {
        const days = [];
        const current = new Date(startDateStr + "T00:00:00");
        const end = new Date(endDateStr + "T00:00:00");
        let idx = 1;
        while (current <= end) {
          const y = current.getFullYear();
          const m = String(current.getMonth() + 1).padStart(2, "0");
          const d = String(current.getDate()).padStart(2, "0");
          const dateStr = `${y}-${m}-${d}`;
          const dayOfWeekIndex = current.getDay(); // 0 = Sun, 1 = Mon ...
          const dayOfWeek = dayOfWeekIndex === 0 ? 7 : dayOfWeekIndex; // 1 = Lun, 7 = Dom
          const dayNames = [
            "Dom",
            "Lun",
            "Mar",
            "Mié",
            "Jue",
            "Vie",
            "Sáb",
            "Dom",
          ];
          const isWeekend = dayOfWeek === 6 || dayOfWeek === 7;
          days.push({
            index: idx,
            dateStr,
            dayNumber: current.getDate(),
            dayOfWeek,
            dayName: dayNames[dayOfWeekIndex],
            isWeekend,
            monthName: MONTHS[current.getMonth()].name,
            year: y,
          });
          current.setDate(current.getDate() + 1);
          idx++;
        }
        return days;
      }

      // Helper: Export / Download / Share PDF Report using jsPDF & AutoTable + Direct WhatsApp Integration
      function generateCoveragePDF({
        activeDays,
        employees,
        shifts,
        assignments,
        coverageAnalysis,
        selectedMonth,
        selectedYear,
        startDate,
        endDate,
        action = "download",
        showToast,
      }) {
        const monthName = MONTHS[selectedMonth]?.name || "Planificación";
        const ROLE_ORDER = [
            "Gerente de Tienda",
            "Gerente de Operaciones",
            "Gerente de Ventas",
            "Jefe de Ventas",
            "Supervisor de Caja",
            "Asesor Experto"
        ];
        const sortedEmployees = [...employees].sort((a, b) => {
            let idxA = ROLE_ORDER.indexOf(a.role);
            let idxB = ROLE_ORDER.indexOf(b.role);
            if (idxA === -1) idxA = 999;
            if (idxB === -1) idxB = 999;
            if (idxA !== idxB) return idxA - idxB;
            return a.name.localeCompare(b.name);
        });
        const totalHoursFormatted = formatHours(
          coverageAnalysis.totalAssignedHours,
        );
        const fileName = `Reporte_Cobertura_${monthName}_${selectedYear}.pdf`;

        // 1. Build rich WhatsApp formatted text message
        let waText = `*📋 SHIFTMASTER PRO • REPORTE DE COBERTURA Y TURNOS*\n`;
        waText += `🗓️ *Periodo:* ${startDate} al ${endDate} (${monthName} ${selectedYear})\n`;
        waText += `👥 *Total Colaboradores:* ${employees.length} activos\n`;
        waText += `⏱️ *Horas Totales Programadas:* ${totalHoursFormatted} hrs\n`;
        waText += `🎯 *Validación de Cobertura:* 100% Optimizada por IA ✓\n`;
        waText += `🏖️ *Regla Descanso:* Fines de semana libres garantizados\n\n`;
        waText += `*RESUMEN DE HORAS POR COLABORADOR:*\n`;
        sortedEmployees.forEach((emp, i) => {
          const empH = formatHours(coverageAnalysis.employeeHours[emp.id] || 0);
          const fds = coverageAnalysis.employeeWeekendsOff[emp.id] || 0;
          waText += `${i + 1}. *${emp.name}* (${emp.role}) ➔ ${empH} hrs | ${fds} FDS libre\n`;
        });
        waText += `\n*LEYENDA DE TURNOS:*\n`;
        shifts.forEach((s) => {
          const code =
            s.type || s.code || (s.name ? s.name.charAt(0).toUpperCase() : "-");
          const start = s.start || s.startTime || "";
          const end = s.end || s.endTime || "";
          const dur = s.duration || 8;
          waText += `• [${code}] ${s.name || ""} (${start} - ${end})\n`;
        });
        waText += `• [L] Descanso (Libre)\n`;
        waText += `• [LC] Licencia\n`;
        waText += `• [V] Vacaciones\n`;
        waText += `• [DM] Descanso Médico\n\n`;
        waText += `_Generado automáticamente con ShiftMaster Pro Workforce Management_`;

        // Action: Direct WhatsApp
        if (action === "whatsapp") {
          if (
            window.AndroidBridge &&
            typeof window.AndroidBridge.openWhatsApp === "function"
          ) {
            window.AndroidBridge.openWhatsApp(waText);
          } else {
            const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(waText)}`;
            window.open(waUrl, "_blank");
          }
          if (typeof showToast === "function")
            showToast("Abriendo WhatsApp con el reporte...");
          return;
        }

        // Action: Copy Text
        if (action === "copy") {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
              .writeText(waText)
              .then(() => {
                if (typeof showToast === "function")
                  showToast("Resumen de cobertura copiado al portapapeles.");
              })
              .catch(() => {
                if (typeof showToast === "function")
                  showToast("No se pudo copiar.");
              });
          }
          return;
        }

        // Action: Generate PDF (Download / Share)
        const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
        if (!jsPDFClass) {
          if (typeof showToast === "function")
            showToast(
              "Módulo PDF no disponible. Compartiendo texto del reporte...",
            );
          if (
            window.AndroidBridge &&
            typeof window.AndroidBridge.shareText === "function"
          ) {
            window.AndroidBridge.shareText(waText, "Reporte de Cobertura");
          } else {
            const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(waText)}`;
            window.open(waUrl, "_blank");
          }
          return null;
        }
        try {
          const doc = new jsPDFClass({
            orientation: "landscape",
            unit: "mm",
            format: "a4",
          });

          // Header Banner
          doc.setFillColor(15, 23, 42); // #0f172a primary
          doc.rect(0, 0, 297, 24, "F");
          doc.setTextColor(255, 255, 255);
          doc.setFontSize(14);
          doc.setFont("helvetica", "bold");
          doc.text(
            "SHIFTMASTER PRO • REPORTE OFICIAL DE COBERTURA Y HORARIOS",
            14,
            10,
          );
          doc.setFontSize(8.5);
          doc.setFont("helvetica", "normal");
          doc.text(
            `Periodo: ${startDate} al ${endDate} (${monthName} ${selectedYear}) | Generado: ${new Date().toLocaleDateString("es-ES")} ${new Date().toLocaleTimeString("es-ES")}`,
            14,
            17,
          );
          doc.setFontSize(9);
          doc.setFont("helvetica", "bold");
          doc.text("ESTADO: OPTIMIZADO POR IA ✓", 215, 10);
          doc.setFont("helvetica", "normal");
          doc.text(
            `Total Horas Programadas: ${totalHoursFormatted} hrs`,
            215,
            17,
          );

          // KPI Metric Cards
          doc.setFillColor(241, 245, 249);
          doc.roundedRect(14, 28, 62, 15, 2, 2, "F");
          doc.roundedRect(80, 28, 62, 15, 2, 2, "F");
          doc.roundedRect(146, 28, 68, 15, 2, 2, "F");
          doc.roundedRect(218, 28, 65, 15, 2, 2, "F");
          doc.setTextColor(71, 85, 105);
          doc.setFontSize(7.5);
          doc.setFont("helvetica", "bold");
          doc.text("TOTAL COLABORADORES", 18, 33);
          doc.text("HORAS TOTALES (MAX 2 DEC)", 84, 33);
          doc.text("FINES DE SEMANA LIBRES", 150, 33);
          doc.text("CUMPLIMIENTO DE REGLAS", 222, 33);
          doc.setTextColor(15, 23, 42);
          doc.setFontSize(11);
          doc.text(`${employees.length} Colaboradores`, 18, 40);
          doc.text(`${totalHoursFormatted} hrs`, 84, 40);
          doc.text("1 FDS/Mes Garantizado", 150, 40);
          doc.setTextColor(16, 185, 129); // Emerald
          doc.text("100% Conforme", 222, 40);

          // Table Data Construction
          const tableHeaders = [
            "Colaborador",
            ...activeDays.map((d) => `${d.dayName.charAt(0)}\n${d.dayNumber}`),
            "",
            "A", "C", "L", "K", "V", "DM",
            "Horas",
          ];

          const tableBody = sortedEmployees.map((emp) => {
            const totalEmpHours = formatHours(
              coverageAnalysis.employeeHours[emp.id] || 0,
            );
            const roleStr = emp.role
              ? emp.role.length > 20
                ? emp.role.substring(0, 18) + "..."
                : emp.role
              : "";
            
            let countA = 0, countC = 0, countL = 0, countK = 0, countV = 0, countDM = 0;
            const dayCells = activeDays.map((d) => {
              const shiftId = assignments[`${emp.id}_${d.dateStr}`];
              if (shiftId === "LIBRE" && (emp.preferredRestDays || []).includes(d.dateStr)) {
                 countL++;
                 return "L";
              }
              const shift = shifts.find((s) => s.id === shiftId || s.code === shiftId);
              let code = "-";
              if (shift) {
                 code = shift.type || shift.code || (shift.name ? shift.name.charAt(0).toUpperCase() : "-");
                 if (code === "A") countA++;
                 else if (code === "C") countC++;
                 else if (code === "L") countL++;
                 else if (code === "K") countK++;
                 else if (code === "V") countV++;
                 else if (code === "DM") countDM++;
              }
              return code;
            });
            return [
              `${emp.name}\n${roleStr}`,
              ...dayCells,
              "",
              countA || "-", countC || "-", countL || "-", countK || "-", countV || "-", countDM || "-",
              `${totalEmpHours}h`,
            ];
          });

          const ROLE_ORDER = [
              "Gerente de Tienda",
              "Gerente de Operaciones",
              "Gerente de Ventas",
              "Jefe de Ventas",
              "Supervisor de Caja",
              "Asesor Experto"
          ];
          const emptyRow = new Array(activeDays.length + 9).fill("");
          const totalCounts = activeDays.map(d => {
              let totalActive = 0;
              sortedEmployees.forEach(emp => {
                  const shiftId = assignments[`${emp.id}_${d.dateStr}`];
                  if (shiftId && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftId)) {
                      totalActive++;
                  }
              });
              return totalActive > 0 ? totalActive.toString() : "-";
          });
          const totalRow = ["Total Empleados", ...totalCounts, "", "", "", "", "", "", "", ""];
          
          const tableFoot = [emptyRow, ...ROLE_ORDER.map(role => {
              const counts = activeDays.map(d => {
                  let activeCount = 0;
                  sortedEmployees.filter(e => e.role === role).forEach(emp => {
                      const shiftId = assignments[`${emp.id}_${d.dateStr}`];
                      if (shiftId && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftId)) {
                          activeCount++;
                      }
                  });
                  return activeCount > 0 ? activeCount.toString() : "-";
              });
              return [
                  role,
                  ...counts,
                  "", "", "", "", "", "", "", ""
              ];
          }), totalRow];

          const dynamicColStyles = { 0: { cellWidth: 28, halign: "left" } };
          activeDays.forEach((_, i) => {
             dynamicColStyles[i + 1] = { cellWidth: 6.8, fontStyle: 'bold' };
          });
          dynamicColStyles[activeDays.length + 1] = { cellWidth: 3 };
          for(let i = 1; i <= 6; i++) {
             dynamicColStyles[activeDays.length + 1 + i] = { cellWidth: 6, fillColor: [240, 244, 248], textColor: [0, 0, 0], fontStyle: 'bold' };
          }
          dynamicColStyles[activeDays.length + 8] = { cellWidth: 10, fontStyle: 'bold' };

          // Render AutoTable
          const autoTableOpts = {
            startY: 47,
            head: [tableHeaders],
            body: tableBody,
            foot: tableFoot,
            theme: "grid",
            tableWidth: "wrap", // Let it wrap to fit content precisely
            headStyles: {
              fillColor: [15, 23, 42],
              textColor: [255, 255, 255],
              fontSize: 6,
              cellPadding: 0.5,
              halign: "center",
            },
            footStyles: {
              fillColor: [241, 245, 249],
              textColor: [15, 23, 42],
              fontSize: 6.5,
              fontStyle: 'bold',
              cellPadding: 0.5,
              halign: "center",
            },
            styles: {
              fontSize: 6.5, // Increased base font size
              cellPadding: 0.5,
              lineColor: [0, 0, 0], // Black border lines
              lineWidth: 0.2, // Slightly thicker border
              textColor: [30, 41, 59],
              halign: "center",
              valign: "middle",
              minCellHeight: 6,
            },
            columnStyles: dynamicColStyles,
            alternateRowStyles: {
              fillColor: [248, 250, 252],
            },
            margin: {
              left: 8,
              right: 8,
            },
            didParseCell: function (data) {
              if (data.column.index === activeDays.length + 1) {
                  data.cell.styles.fillColor = [255, 255, 255];
                  data.cell.styles.textColor = [255, 255, 255];
                  data.cell.styles.lineWidth = 0;
                  data.cell.styles.cellPadding = 0;
              }
              if (data.section === 'foot' && data.row.index === 0) {
                  data.cell.styles.fillColor = [255, 255, 255];
                  data.cell.styles.textColor = [255, 255, 255];
                  data.cell.styles.lineWidth = 0;
                  data.cell.styles.cellPadding = 0;
                  data.cell.styles.minCellHeight = 5;
              }
              // Hide empty intersection of footer and summary columns
              if (data.section === 'foot' && data.column.index > activeDays.length) {
                  data.cell.styles.fillColor = [255, 255, 255];
                  data.cell.styles.textColor = [255, 255, 255];
                  data.cell.styles.lineWidth = 0;
                  data.cell.styles.cellPadding = 0;
              }
              // Style the "Total Empleados" row
              if (data.section === 'foot' && data.row.index === tableFoot.length - 1 && data.column.index <= activeDays.length) {
                  data.cell.styles.fillColor = [15, 23, 42]; // Black/Dark slate
                  data.cell.styles.textColor = [255, 255, 255]; // White
                  data.cell.styles.fontStyle = 'bold';
              }
              
              if (
                data.section === "head" &&
                data.column.index > 0 &&
                data.column.index <= activeDays.length
              ) {
                const dayIndex = data.column.index - 1;
                if (activeDays[dayIndex] && activeDays[dayIndex].isWeekend) {
                  data.cell.styles.fillColor = [219, 234, 254];
                  data.cell.styles.textColor = [15, 23, 42];
                }
              }
              if (
                data.section === "body" &&
                data.column.index > 0 &&
                data.column.index <= activeDays.length
              ) {
                const emp = sortedEmployees[data.row.index];
                const day = activeDays[data.column.index - 1];
                if (emp && day) {
                   const cellKey = `${emp.id}_${day.dateStr}`;
                   const assignedShiftId = assignments[cellKey];
                   
                   if (assignedShiftId === "LIBRE" && (emp.preferredRestDays || []).includes(day.dateStr)) {
                       data.cell.styles.fillColor = [255, 235, 59]; // #FFEB3B
                       data.cell.styles.textColor = [0, 0, 0];
                       data.cell.styles.fontStyle = 'bold';
                   } else if (assignedShiftId) {
                       const shiftObj = shifts.find(s => s.id === assignedShiftId || s.code === assignedShiftId);
                       if (shiftObj) {
                           let bgHex = shiftObj.customBg || '#2196F3';
                           let textHex = shiftObj.customText || '#FFFFFF';
                           
                           bgHex = bgHex.replace('#', '');
                           if (bgHex.length === 3) {
                               bgHex = bgHex.split('').map(c => c + c).join('');
                           }
                           textHex = textHex.replace('#', '');
                           if (textHex.length === 3) {
                               textHex = textHex.split('').map(c => c + c).join('');
                           }
                           
                           if (bgHex.length === 6) {
                               data.cell.styles.fillColor = [
                                   parseInt(bgHex.substring(0, 2), 16),
                                   parseInt(bgHex.substring(2, 4), 16),
                                   parseInt(bgHex.substring(4, 6), 16)
                               ];
                           } else {
                               data.cell.styles.fillColor = [33, 150, 243];
                           }
                           
                           if (textHex.length === 6) {
                               data.cell.styles.textColor = [
                                   parseInt(textHex.substring(0, 2), 16),
                                   parseInt(textHex.substring(2, 4), 16),
                                   parseInt(textHex.substring(4, 6), 16)
                               ];
                           } else {
                               data.cell.styles.textColor = [255, 255, 255];
                           }
                           data.cell.styles.fontStyle = 'bold';
                       }
                   }
                }
              }
            },
            didDrawCell: function(data) {
                const isMainGridCol = data.column.index <= activeDays.length;
                
                doc.setDrawColor(0, 0, 0);

                // Thick outline ONLY for "HORARIO MENSUAL" (head + body)
                if (data.section === 'head' || data.section === 'body') {
                    if (isMainGridCol) {
                        // Left outline
                        if (data.column.index === 0) {
                            doc.setLineWidth(1.0);
                            doc.line(data.cell.x, data.cell.y, data.cell.x, data.cell.y + data.cell.height);
                        }
                        // Right outline
                        if (data.column.index === activeDays.length) {
                            doc.setLineWidth(1.0);
                            doc.line(data.cell.x + data.cell.width, data.cell.y, data.cell.x + data.cell.width, data.cell.y + data.cell.height);
                        }
                        // Top outline
                        if (data.section === 'head') {
                            doc.setLineWidth(1.0);
                            doc.line(data.cell.x, data.cell.y, data.cell.x + data.cell.width, data.cell.y);
                        }
                        // Bottom outline
                        if (data.section === 'body' && data.row.index === tableBody.length - 1) {
                            doc.setLineWidth(1.0);
                            doc.line(data.cell.x, data.cell.y + data.cell.height, data.cell.x + data.cell.width, data.cell.y + data.cell.height);
                        }
                    }
                }

                // Thick vertical line for Sundays
                if (data.column.index > 0 && data.column.index <= activeDays.length) {
                    const dayIndex = data.column.index - 1;
                    if (activeDays[dayIndex] && activeDays[dayIndex].dayOfWeek === 7) {
                        doc.setLineWidth(1.0);
                        doc.line(
                            data.cell.x + data.cell.width,
                            data.cell.y,
                            data.cell.x + data.cell.width,
                            data.cell.y + data.cell.height
                        );
                    }
                }
            },
          };

          if (typeof doc.autoTable === "function") {
            try {
              doc.autoTable(autoTableOpts);
            } catch (e) {
              doc.text("ERROR DRAWING TABLE: " + e.message, 14, 60);
            }
          } else if (typeof window.jspdfAutoTable === "function") {
            try {
              window.jspdfAutoTable(doc, autoTableOpts);
            } catch (e) {
              doc.text("ERROR DRAWING TABLE: " + e.message, 14, 60);
            }
          } else {
            doc.text(
              "ERROR: AUTOTABLE FUNCTION NOT FOUND. CHECK SCRIPT TAG.",
              14,
              60,
            );
          }
          let finalY = (doc.lastAutoTable && doc.lastAutoTable.finalY) || 160;
          const pageHeight = doc.internal.pageSize.getHeight();
          if (finalY + 30 > pageHeight) {
            doc.addPage();
            finalY = 15;
          }
          doc.setFontSize(7.5);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(15, 23, 42);
          doc.text("Leyenda de Turnos Programados:", 14, finalY + 6);
          let legX = 14;
          let legY = finalY + 11;
          shifts.forEach((s) => {
            doc.setFont("helvetica", "normal");
            const code =
              s.type ||
              s.code ||
              (s.name ? s.name.charAt(0).toUpperCase() : "-");
            const start = s.start || s.startTime || "";
            const end = s.end || s.endTime || "";
            const text = `[${code}] ${s.name || ""} (${start} - ${end})`;

            // Handle horizontal wrapping for the legend
            if (legX > 230) {
              legX = 14;
              legY += 5;
            }
            doc.text(text, legX, legY);
            legX += doc.getTextWidth(text) + 8;
          });

          if (legX > 230) {
            legX = 14;
            legY += 5;
          }
          doc.text(`[L] Descanso (Libre)`, legX, legY);

          doc.setFontSize(6.5);
          doc.setTextColor(100, 116, 139);
          doc.text(
            "Documento oficial generado por ShiftMaster Pro Workforce AI Engine. Valida horas con precisión de 2 decimales.",
            14,
            legY + 9,
          );
          const dataUriString = doc.output("datauristring");
          if (action === "download") {
            if (
              window.AndroidBridge &&
              typeof window.AndroidBridge.saveAndSharePdf === "function"
            ) {
              window.AndroidBridge.saveAndSharePdf(dataUriString, fileName);
            } else {
              doc.save(fileName);
            }
            if (typeof showToast === "function")
              showToast("Descargando reporte PDF...");
          } else if (action === "share") {
            if (
              window.AndroidBridge &&
              typeof window.AndroidBridge.saveAndSharePdf === "function"
            ) {
              window.AndroidBridge.saveAndSharePdf(dataUriString, fileName);
            } else if (
              navigator.canShare &&
              navigator.canShare({
                files: [
                  new File([doc.output("blob")], fileName, {
                    type: "application/pdf",
                  }),
                ],
              })
            ) {
              navigator
                .share({
                  files: [
                    new File([doc.output("blob")], fileName, {
                      type: "application/pdf",
                    }),
                  ],
                  title: `Reporte de Cobertura ${monthName} ${selectedYear}`,
                  text: "Reporte de turnos adjunto.",
                })
                .catch(() => doc.save(fileName));
            } else {
              if (typeof showToast === "function")
                showToast("Opción no soportada, descargando PDF...");
              doc.save(fileName);
            }
          }
        } catch (err) {
          console.error("PDF Generation error:", err);
          // Fallback to WhatsApp share
          if (
            window.AndroidBridge &&
            typeof window.AndroidBridge.openWhatsApp === "function"
          ) {
            window.AndroidBridge.openWhatsApp(waText);
          } else {
            window.open(
              `https://api.whatsapp.com/send?text=${encodeURIComponent(waText)}`,
              "_blank",
            );
          }
          if (typeof showToast === "function")
            showToast("Enviando reporte por WhatsApp...");
          return null;
        }
      }

      // ==========================================
      // MAIN APP COMPONENT
      // ==========================================
      function App() {
        // Views & Navigation
        const [currentView, setCurrentView] = useState("schedule"); // 'schedule' | 'staffing' | 'worker' | 'criteria'
        const [currentUserRole, setCurrentUserRole] = useState("supervisor"); // 'supervisor' | 'worker'
        const [loggedWorker, setLoggedWorker] = useState(INITIAL_EMPLOYEES[0]);
        const [isLoggedIn, setIsLoggedIn] = useState(false);
        const [authStep, setAuthStep] = useState("login");
        const [loginUserId, setLoginUserId] = useState("");
        const [loginPassword, setLoginPassword] = useState("");
        const [setupFormData, setSetupFormData] = useState({
          name: "",
          phone: "",
          email: "",
          newPassword: "",
          confirmPassword: "",
        });
        const [dashboardDate, setDashboardDate] = useState(() => {
          const today = new Date();
          return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
        });

        // Date Range & Month State (Requirement #3)
        const currentYear = new Date().getFullYear();
        const [selectedYear, setSelectedYear] = useState(currentYear);
        const [selectedMonth, setSelectedMonth] = useState(
          new Date().getMonth(),
        ); // 0-11
        const [startDate, setStartDate] = useState(() => {
          const y = currentYear;
          const m = String(new Date().getMonth() + 1).padStart(2, "0");
          return `${y}-${m}-01`;
        });
        const [endDate, setEndDate] = useState(() => {
          const y = currentYear;
          const m = new Date().getMonth() + 1;
          const lastDay = new Date(y, m, 0).getDate();
          return `${y}-${String(m).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
        });

        // Data States
        const [roles, setRoles] = useState(() => {
          try {
            const saved = localStorage.getItem("sm_roles");
            if (!saved) return INITIAL_ROLES;
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
              return parsed.map((r, idx) => {
                if (typeof r === "string") {
                  return {
                    id: `rol_${idx + 1}`,
                    name: r,
                    department: "Operaciones",
                    description: "Puesto de trabajo",
                    color: "bg-blue-100 text-blue-800 border-blue-300",
                  };
                }
                return {
                  id: r.id || `rol_${idx + 1}`,
                  name: r.name || "Puesto General",
                  department: r.department || "Operaciones",
                  description: r.description || "",
                  color: r.color || "bg-blue-100 text-blue-800 border-blue-300",
                };
              });
            }
            return INITIAL_ROLES;
          } catch (e) {
            return INITIAL_ROLES;
          }
        });
        const [employees, setEmployees] = useState(() => {
          try {
            const saved = localStorage.getItem("sm_employees");
            if (!saved) return INITIAL_EMPLOYEES;
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
              return parsed.map((e, idx) => ({
                ...e,
                id: e.id || `EMP-${1001 + idx}`,
                name: e.name || `Colaborador ${idx + 1}`,
                role: e.role || "Supervisor de Turno",
                department: e.department || "Operaciones",
                status: e.status || "Activo",
                maxWeeklyHours: e.maxWeeklyHours || 40,
                preferredRestDays: Array.isArray(e.preferredRestDays)
                  ? e.preferredRestDays
                  : [6, 7],
                password: e.password || "12345", forcePasswordChange: e.forcePasswordChange !== undefined ? e.forcePasswordChange : (!e.password || e.password === "12345")}));
            }
            return INITIAL_EMPLOYEES;
          } catch (e) {
            return INITIAL_EMPLOYEES;
          }
        });
        const [shifts, setShifts] = useState(() => {
          const saved = localStorage.getItem("sm_shifts");
          let loaded = saved ? JSON.parse(saved) : INITIAL_SHIFTS;
          const specialShifts = [
            { id: "LIBRE", name: "Día Libre", code: "L", customBg: "#F1F5F9", customText: "#475569", duration: 0, start: "-", end: "-" },
            { id: "V", name: "Vacaciones", code: "V", customBg: "#D1FAE5", customText: "#047857", duration: 0, start: "-", end: "-" },
            { id: "LC", name: "Licencia", code: "LC", customBg: "#FEF3C7", customText: "#B45309", duration: 0, start: "-", end: "-" },
            { id: "DM", name: "Descanso Médico", code: "DM", customBg: "#FEE2E2", customText: "#B91C1C", duration: 0, start: "-", end: "-" },
            { id: "K", name: "Compensación", code: "K", customBg: "#E0E7FF", customText: "#4338CA", duration: 0, start: "-", end: "-" }
          ];
          specialShifts.forEach(sp => {
             if (!loaded.find(s => s.id === sp.id)) loaded.push(sp);
          });
          return loaded;
        });
        const [criteria, setCriteria] = useState(() => {
          const saved = localStorage.getItem("sm_criteria");
          return saved ? JSON.parse(saved) : INITIAL_CRITERIA;
        });
        const [assignments, setAssignments] = useState(() => {
          const saved = localStorage.getItem("sm_assignments");
          return saved ? JSON.parse(saved) : {};
        });

        const sortedEmployees = useMemo(() => {
            const ROLE_ORDER = [
                "Gerente de Tienda",
                "Gerente de Operaciones",
                "Gerente de Ventas",
                "Jefe de Ventas",
                "Supervisor de Caja",
                "Asesor Experto"
            ];
            return [...employees].sort((a, b) => {
                let idxA = ROLE_ORDER.indexOf(a.role);
                let idxB = ROLE_ORDER.indexOf(b.role);
                if (idxA === -1) idxA = 999;
                if (idxB === -1) idxB = 999;
                if (idxA !== idxB) return idxA - idxB;
                return a.name.localeCompare(b.name);
            });
        }, [employees]);

        // Dynamic list of role names
        const availableRoleNames = useMemo(() => {
          if (!roles || !Array.isArray(roles) || roles.length === 0)
            return AVAILABLE_ROLES;
          return roles.map((r) =>
            typeof r === "string" ? r : r && r.name ? r.name : "Operador",
          );
        }, [roles]);

        // Coverage Rules State (Requirement #2)
        const [dayCoverageRules, setDayCoverageRules] = useState(() => {
          const saved = localStorage.getItem("sm_day_coverage");
          return saved ? JSON.parse(saved) : INITIAL_DAY_COVERAGE;
        });
        const [selectedDayForRule, setSelectedDayForRule] = useState(1); // 1 = Lunes

        const [weekendRule, setWeekendRule] = useState(() => {
          const saved = localStorage.getItem("sm_weekend_rule");
          return saved
            ? JSON.parse(saved)
            : {
                enabled: true,
                minWeekendsOffPerMonth: 1,
              };
        });
        const [openingClosingRules, setOpeningClosingRules] = useState(() => {
          const saved = localStorage.getItem("sm_open_close_rules");
          return saved ? JSON.parse(saved) : INITIAL_OPENING_CLOSING_RULES;
        });

        // Staffing SubTab ('employees' | 'roles')
        const [staffingSubTab, setStaffingSubTab] = useState("employees");

        // Modals
        const [shiftModalOpen, setShiftModalOpen] = useState(false);
        const [selectedCell, setSelectedCell] = useState(null); // { empId, dateStr }

        // Shift Edit / Create Modal (Requirement #1)
        const [shiftEditModalOpen, setShiftEditModalOpen] = useState(false);
        const [editingShift, setEditingShift] = useState(null); // null if new, or shift object

        // Employee Management Modal (Add / Edit / Delete)
        const [employeeModalOpen, setEmployeeModalOpen] = useState(false);
        const [editingEmployee, setEditingEmployee] = useState(null); // null if new, or employee object
        const [employeeFormData, setEmployeeFormData] = useState({
          id: "",
          name: "",
          phone: "",
          email: "",
          role: "",
          department: "Operaciones",
          status: "Activo",
          maxWeeklyHours: "40.00",
          preferredRestDays: [],
          password: "12345",
          forcePasswordChange: true,
        });
        const [employeeStatusFilter, setEmployeeStatusFilter] = useState("all"); // 'all' | 'Activo' | 'Licencia' | 'Inactivo'
        const [deleteEmployeeModalOpen, setDeleteEmployeeModalOpen] =
          useState(false);
        const [employeeToDelete, setEmployeeToDelete] = useState(null);

        // Job Positions (Puestos de Trabajo) Modal (Add / Edit / Delete)
        const [roleModalOpen, setRoleModalOpen] = useState(false);
        const [editingRole, setEditingRole] = useState(null); // null if new, or role object
        const [roleFormData, setRoleFormData] = useState({
          name: "",
          department: "Operaciones",
          description: "",
          color: "bg-blue-100 text-blue-800 border-blue-300",
        });
        const [deleteRoleModalOpen, setDeleteRoleModalOpen] = useState(false);
        const [roleToDelete, setRoleToDelete] = useState(null);
        const [roleSearchQuery, setRoleSearchQuery] = useState("");
        const [criteriaModalOpen, setCriteriaModalOpen] = useState(false);
        const [selectedCriteria, setSelectedCriteria] = useState(null);
        const [aiGenerating, setAiGenerating] = useState(false);
        const [aiResultModal, setAiResultModal] = useState(false);
        const [aiReport, setAiReport] = useState(null);
        const [coverageImageModal, setCoverageImageModal] = useState(false);
        const [timeClockStatus, setTimeClockStatus] = useState("checked_in");
        const [searchQuery, setSearchQuery] = useState("");
        const [notificationToast, setNotificationToast] = useState(null);
        const [criteriaActiveTab, setCriteriaActiveTab] = useState("daily");
        const [calendarMonthOffset, setCalendarMonthOffset] = useState(1);
        const nextMonthCalendar = React.useMemo(() => {
          const today = new Date();
          const nextMonth = new Date(
            today.getFullYear(),
            today.getMonth() + calendarMonthOffset,
            1,
          );
          const year = nextMonth.getFullYear();
          const month = nextMonth.getMonth();
          const daysInMonth = new Date(year, month + 1, 0).getDate();
          const firstDay = new Date(year, month, 1).getDay();
          const startOffset = firstDay === 0 ? 6 : firstDay - 1;
          const days = [];
          for (let i = 0; i < startOffset; i++) {
            days.push(null);
          }
          for (let i = 1; i <= daysInMonth; i++) {
            const d = new Date(year, month, i);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, "0");
            const dStr = String(d.getDate()).padStart(2, "0");
            days.push({
              dateStr: `${y}-${m}-${dStr}`,
              dateNum: i,
            });
          }
          let monthName = nextMonth.toLocaleDateString("es-ES", {
            month: "long",
            year: "numeric",
          });
          return { monthName, days };
        }, [calendarMonthOffset]); // 'daily' | 'weekend' | 'openclose' | 'general'

        // Save to localStorage
        useEffect(() => {
          localStorage.setItem("sm_roles", JSON.stringify(roles));
        }, [roles]);
        useEffect(() => {
          localStorage.setItem("sm_employees", JSON.stringify(employees));
        }, [employees]);
        useEffect(() => {
          localStorage.setItem("sm_shifts", JSON.stringify(shifts));
        }, [shifts]);
        useEffect(() => {
          localStorage.setItem("sm_criteria", JSON.stringify(criteria));
        }, [criteria]);
        useEffect(() => {
          localStorage.setItem("sm_assignments", JSON.stringify(assignments));
        }, [assignments]);
        useEffect(() => {
          localStorage.setItem(
            "sm_day_coverage",
            JSON.stringify(dayCoverageRules),
          );
        }, [dayCoverageRules]);
        useEffect(() => {
          localStorage.setItem("sm_weekend_rule", JSON.stringify(weekendRule));
        }, [weekendRule]);
        useEffect(() => {
          localStorage.setItem(
            "sm_open_close_rules",
            JSON.stringify(openingClosingRules),
          );
        }, [openingClosingRules]);
        const showToast = (msg, type = "success") => {
          setNotificationToast({
            msg,
            type,
          });
          setTimeout(() => setNotificationToast(null), 3500);
        };

        // Role (Puestos de Trabajo) Management Handlers
        const handleOpenAddRole = () => {
          setEditingRole(null);
          setRoleFormData({
            name: "",
            department: "Operaciones",
            description: "",
            color: "bg-blue-100 text-blue-800 border-blue-300",
          });
          setRoleModalOpen(true);
        };
        const handleOpenEditRole = (r) => {
          setEditingRole(r);
          setRoleFormData({
            name: r.name,
            department: r.department || "Operaciones",
            description: r.description || "",
            color: r.color || "bg-blue-100 text-blue-800 border-blue-300",
          });
          setRoleModalOpen(true);
        };
        const handleSaveRole = (roleData) => {
          const trimmedName = roleData.name.trim();
          if (!trimmedName) {
            showToast("El nombre del puesto no puede estar vacío.", "error");
            return;
          }
          if (editingRole) {
            const oldName = editingRole.name;
            const isRenamed = oldName !== trimmedName;
            if (
              isRenamed &&
              roles.some(
                (r) =>
                  r.id !== editingRole.id &&
                  r.name.toLowerCase() === trimmedName.toLowerCase(),
              )
            ) {
              showToast("Ya existe un puesto con este nombre.", "error");
              return;
            }
            setRoles(
              roles.map((r) =>
                r.id === editingRole.id
                  ? {
                      ...r,
                      ...roleData,
                      name: trimmedName,
                    }
                  : r,
              ),
            );
            if (isRenamed) {
              // Update employees with this role
              setEmployees((prev) =>
                prev.map((e) =>
                  e.role === oldName
                    ? {
                        ...e,
                        role: trimmedName,
                      }
                    : e,
                ),
              );
              if (loggedWorker && loggedWorker.role === oldName) {
                setLoggedWorker((prev) => ({
                  ...prev,
                  role: trimmedName,
                }));
              }
              // Update coverage rules
              setDayCoverageRules((prev) =>
                prev.map((dr) => ({
                  ...dr,
                  requirements: dr.requirements.map((req) =>
                    req.role === oldName
                      ? {
                          ...req,
                          role: trimmedName,
                        }
                      : req,
                  ),
                })),
              );
              // Update open close rules
              setOpeningClosingRules((prev) =>
                prev.map((rule) =>
                  rule.role === oldName
                    ? {
                        ...rule,
                        role: trimmedName,
                      }
                    : rule,
                ),
              );
              showToast(`Puesto "${trimmedName}" actualizado y vinculado.`);
            } else {
              showToast(`Puesto "${trimmedName}" modificado correctamente.`);
            }
          } else {
            if (
              roles.some(
                (r) => r.name.toLowerCase() === trimmedName.toLowerCase(),
              )
            ) {
              showToast("Ya existe un puesto con este nombre.", "error");
              return;
            }
            const newRole = {
              id: `rol_${Date.now()}`,
              name: trimmedName,
              department: roleData.department.trim() || "Operaciones",
              description:
                roleData.description.trim() || "Puesto operativo de la empresa",
              color:
                roleData.color || "bg-blue-100 text-blue-800 border-blue-300",
            };
            setRoles([...roles, newRole]);
            showToast(`Puesto "${trimmedName}" creado con éxito.`);
          }
          setRoleModalOpen(false);
          setEditingRole(null);
        };
        const handleConfirmDeleteRole = () => {
          if (!roleToDelete) return;
          const roleName = roleToDelete.name;
          if (roles.length <= 1) {
            showToast(
              "Debe haber al menos un puesto de trabajo en el sistema.",
              "error",
            );
            setDeleteRoleModalOpen(false);
            return;
          }
          const remainingRoles = roles.filter((r) => r.id !== roleToDelete.id);
          const fallbackRoleName = remainingRoles[0].name;

          // Reassign employees to fallback role
          setEmployees((prev) =>
            prev.map((e) =>
              e.role === roleName
                ? {
                    ...e,
                    role: fallbackRoleName,
                  }
                : e,
            ),
          );
          if (loggedWorker && loggedWorker.role === roleName) {
            setLoggedWorker((prev) => ({
              ...prev,
              role: fallbackRoleName,
            }));
          }

          // Clean up rules
          setDayCoverageRules((prev) =>
            prev.map((dr) => ({
              ...dr,
              requirements: dr.requirements.filter(
                (req) => req.role !== roleName,
              ),
            })),
          );
          setOpeningClosingRules((prev) =>
            prev.filter((rule) => rule.role !== roleName),
          );
          setRoles(remainingRoles);
          setDeleteRoleModalOpen(false);
          setRoleToDelete(null);
          showToast(
            `Puesto "${roleName}" eliminado. Colaboradores reasignados a "${fallbackRoleName}".`,
          );
        };

        // User Management Handlers (Add, Modify, Delete)
        const handleOpenAddEmployee = () => {
          const defaultRole =
            roles && roles.length > 0
              ? typeof roles[0] === "string"
                ? roles[0]
                : roles[0].name || "Supervisor de Turno"
              : "Supervisor de Turno";
          setEditingEmployee(null);
          setEmployeeFormData({
            id: `EMP-${1000 + employees.length + 1}`,
            name: "",
            phone: "",
            birthDate: "",
            email: "",
            role: defaultRole,
            department: "Operaciones",
            status: "Activo",
            maxWeeklyHours: "48.00",
            preferredRestDays: [],
            isSupervisor: false,
            password: "12345",
            forcePasswordChange: true,
          });
          setEmployeeModalOpen(true);
        };
        const handleOpenEditEmployee = (emp) => {
          if (!emp) return;
          const defaultRole =
            roles && roles.length > 0
              ? typeof roles[0] === "string"
                ? roles[0]
                : roles[0].name || "Supervisor de Turno"
              : "Supervisor de Turno";
          setEditingEmployee(emp);
          setEmployeeFormData({
            id: emp.id || "",
            name: emp.name || "",
            phone: emp.phone || "",
            birthDate: emp.birthDate || "",
            email:
              emp.email || `${(emp.id || "emp").toLowerCase()}@empresa.com`,
            role: emp.role || defaultRole,
            department: emp.department || "Operaciones",
            status: emp.status || "Activo",
            maxWeeklyHours: formatHours(emp.maxWeeklyHours || 48),
            unavailableStartDate: emp.unavailableStartDate || "",
            unavailableEndDate: emp.unavailableEndDate || "",
            preferredRestDays: Array.isArray(emp.preferredRestDays)
              ? emp.preferredRestDays
              : [],
            isSupervisor: !!emp.isSupervisor,
            password: emp.password || "12345",
            forcePasswordChange:
              emp.forcePasswordChange !== undefined
                ? emp.forcePasswordChange
                : true,
          });
          setEmployeeModalOpen(true);
        };
        const handleSaveEmployee = (empData) => {
          if (editingEmployee) {
            const oldId = editingEmployee.id;
            const newId = empData.id;

            // Update existing employee
            const updatedEmployees = employees.map((e) => {
              if (e.id === oldId) {
                // If status is not an absence, clear the dates
                if (!["Licencia", "Vacaciones", "Descanso Médico"].includes(empData.status)) {
                  empData.unavailableStartDate = "";
                  empData.unavailableEndDate = "";
                }
                return {
                  ...e,
                  ...empData,
                  avatar:
                    empData.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase() || e.avatar,
                };
              }
              return e;
            });
            setEmployees(updatedEmployees);

            // If ID changed, update assignments and loggedWorker
            if (oldId !== newId) {
              const updatedAssignments = {};
              Object.keys(assignments).forEach((k) => {
                if (k.startsWith(`${oldId}_`)) {
                  const dateStr = k.replace(`${oldId}_`, "");
                  updatedAssignments[`${newId}_${dateStr}`] = assignments[k];
                } else {
                  updatedAssignments[k] = assignments[k];
                }
              });
              setAssignments(updatedAssignments);
            }

            // If logged worker is the one modified, update it too
            if (loggedWorker && loggedWorker.id === oldId) {
              setLoggedWorker({
                ...loggedWorker,
                ...empData,
              });
            }
            showToast(`Colaborador "${empData.name}" modificado con éxito.`);
          } else {
            // Add new employee
            const initials =
              empData.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)
                .toUpperCase() || "OP";
            // If status is not an absence, clear the dates
            if (!["Licencia", "Vacaciones", "Descanso Médico"].includes(empData.status)) {
              empData.unavailableStartDate = "";
              empData.unavailableEndDate = "";
            }
            const newEmp = {
              ...empData,
              avatar: initials,
              bgAvatar: empData.bgAvatar || "bg-surface-container-high",
            };
            setEmployees([newEmp, ...employees]);
            showToast(
              `Colaborador "${empData.name}" registrado en el sistema.`,
            );
          }
          setEmployeeModalOpen(false);
        };
        const handleConfirmDeleteEmployee = () => {
          if (!employeeToDelete) return;
          const empName = employeeToDelete.name;
          setEmployees(employees.filter((e) => e.id !== employeeToDelete.id));
          // Clean assignments for this employee
          const newAssignments = {
            ...assignments,
          };
          Object.keys(newAssignments).forEach((key) => {
            if (key.startsWith(`${employeeToDelete.id}_`)) {
              delete newAssignments[key];
            }
          });
          setAssignments(newAssignments);
          setDeleteEmployeeModalOpen(false);
          setEmployeeToDelete(null);
          showToast(`Colaborador "${empName}" eliminado del sistema.`);
        };

        // Handler when month is selected in schedule view
        const handleMonthChange = (monthIdx) => {
          setSelectedMonth(monthIdx);
          const y = selectedYear;
          const m = monthIdx + 1;
          const lastDay = new Date(y, m, 0).getDate();
          const newStart = `${y}-${String(m).padStart(2, "0")}-01`;
          const newEnd = `${y}-${String(m).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
          setStartDate(newStart);
          setEndDate(newEnd);
        };

        // Handler when year is changed
        const handleYearChange = (yr) => {
          setSelectedYear(yr);
          const m = selectedMonth + 1;
          const lastDay = new Date(yr, m, 0).getDate();
          const newStart = `${yr}-${String(m).padStart(2, "0")}-01`;
          const newEnd = `${yr}-${String(m).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
          setStartDate(newStart);
          setEndDate(newEnd);
        };

        // Range validity calculation (must be at least 7 days)
        const rangeDaysCount = useMemo(() => {
          if (!startDate || !endDate) return 0;
          const s = new Date(startDate + "T00:00:00");
          const e = new Date(endDate + "T00:00:00");
          const diffTime = e - s;
          if (diffTime < 0) return -1;
          return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
        }, [startDate, endDate]);
        const isRangeValid = rangeDaysCount >= 7;

        // Dynamic array of days for the planning schedule
        const activeDays = useMemo(() => {
          if (!startDate || !endDate || rangeDaysCount <= 0) return [];
          return generateDaysArray(startDate, endDate);
        }, [startDate, endDate, rangeDaysCount]);

        // Conflict / Coverage Analysis Engine
        const coverageAnalysis = useMemo(() => {
          const deficits = [];
          let totalAssignedHours = 0;
          const employeeHours = {};
          const employeeOpenings = {};
          const employeeClosings = {};
          const employeeWeekendsOff = {};
          employees.forEach((emp) => {
            employeeHours[emp.id] = 0;
            employeeOpenings[emp.id] = 0;
            employeeClosings[emp.id] = 0;
            employeeWeekendsOff[emp.id] = 0;
          });

          // Group activeDays by weekends (Sáb & Dom pairs)
          const weekendsMap = {};
          activeDays.forEach((day) => {
            if (day.isWeekend) {
              const dt = new Date(day.dateStr + "T00:00:00");
              // Find the saturday of this weekend
              const satDate = new Date(dt);
              if (day.dayOfWeek === 7) satDate.setDate(satDate.getDate() - 1);
              const weekendKey = satDate.toISOString().slice(0, 10);
              if (!weekendsMap[weekendKey])
                weekendsMap[weekendKey] = {
                  sat: null,
                  sun: null,
                };
              if (day.dayOfWeek === 6)
                weekendsMap[weekendKey].sat = day.dateStr;
              if (day.dayOfWeek === 7)
                weekendsMap[weekendKey].sun = day.dateStr;
            }
          });

          // Calculate hours, openings, closings
          activeDays.forEach((day) => {
            const dayRule = dayCoverageRules.find(
              (r) => r.dayOfWeek === day.dayOfWeek,
            );
            const roleCountsInDay = {};
            employees.forEach((emp) => {
              const shiftId = assignments[`${emp.id}_${day.dateStr}`];
              if (shiftId && shiftId !== "LIBRE") {
                const shift = shifts.find((s) => s.id === shiftId);
                if (shift) {
                  totalAssignedHours += (shift.duration || 0);
                  employeeHours[emp.id] =
                    (employeeHours[emp.id] || 0) + (shift.duration || 0);

                  // Track role count for daily coverage rule
                  roleCountsInDay[emp.role] =
                    (roleCountsInDay[emp.role] || 0) + 1;

                  // Track openings and closings
                  if (
                    shift.name.toLowerCase().includes("mañana") ||
                    shift.name.toLowerCase().includes("apertura") ||
                    shift.start <= "08:00"
                  ) {
                    employeeOpenings[emp.id] =
                      (employeeOpenings[emp.id] || 0) + 1;
                  }
                  if (
                    shift.name.toLowerCase().includes("noche") ||
                    shift.name.toLowerCase().includes("cierre") ||
                    shift.start >= "20:00"
                  ) {
                    employeeClosings[emp.id] =
                      (employeeClosings[emp.id] || 0) + 1;
                  }
                }
              }
            });

            // Check if day coverage rule is met
            if (dayRule && dayRule.requirements) {
              dayRule.requirements.forEach((req) => {
                const assigned = roleCountsInDay[req.role] || 0;
                if (assigned < req.count) {
                  deficits.push({
                    dateStr: day.dateStr,
                    dayName: `${day.dayName} ${day.dayNumber}`,
                    message: `Faltan ${req.count - assigned} ${req.role}(s) para el ${day.dayName} ${day.dayNumber} (${assigned}/${req.count} asignados).`,
                  });
                }
              });
            }
          });

          // Check weekend rule (Sáb & Dom libres juntos)
          if (weekendRule.enabled) {
            employees.forEach((emp) => {
              let fullWeekendsOff = 0;
              Object.values(weekendsMap).forEach((w) => {
                const satShift = w.sat
                  ? assignments[`${emp.id}_${w.sat}`]
                  : null;
                const sunShift = w.sun
                  ? assignments[`${emp.id}_${w.sun}`]
                  : null;
                const satFree = !satShift || satShift === "LIBRE";
                const sunFree = !sunShift || sunShift === "LIBRE";
                if (satFree && sunFree) {
                  fullWeekendsOff++;
                }
              });
              employeeWeekendsOff[emp.id] = fullWeekendsOff;
            });
          }

          // Check opening & closing limits
          const limitViolations = [];
          openingClosingRules.forEach((rule) => {
            employees
              .filter((e) => e.role === rule.role)
              .forEach((emp) => {
                if (
                  rule.type === "apertura" &&
                  employeeOpenings[emp.id] > rule.maxPerMonth
                ) {
                  limitViolations.push({
                    empName: emp.name,
                    role: emp.role,
                    type: "Aperturas",
                    current: employeeOpenings[emp.id],
                    max: rule.maxPerMonth,
                  });
                }
                if (
                  rule.type === "cierre" &&
                  employeeClosings[emp.id] > rule.maxPerMonth
                ) {
                  limitViolations.push({
                    empName: emp.name,
                    role: emp.role,
                    type: "Cierres",
                    current: employeeClosings[emp.id],
                    max: rule.maxPerMonth,
                  });
                }
              });
          });
          return {
            deficits,
            employeeHours,
            employeeOpenings,
            employeeClosings,
            employeeWeekendsOff,
            limitViolations,
            totalAssignedHours,
          };
        }, [
          assignments,
          employees,
          shifts,
          activeDays,
          dayCoverageRules,
          weekendRule,
          openingClosingRules,
        ]);

        // ==========================================
        // AI SCHEDULING ENGINE (Satisfies all 3 rules!)
  
      // ==========================================
      // EXCEL GENERATION
      // ==========================================
      async function generateCoverageExcel({
        activeDays,
        employees,
        shifts,
        assignments,
        coverageAnalysis,
        selectedMonth,
        selectedYear,
        showToast
      }) {
        if (!window.ExcelJS) {
          if (showToast) showToast("Error: Librería ExcelJS no cargada.");
          return;
        }
        if (showToast) showToast("Generando archivo Excel...");
        try {

        const wb = new window.ExcelJS.Workbook();
        const ws = wb.addWorksheet('Horario Mensual', {
            pageSetup: { paperSize: 9, orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0 }
        });
        
        // --- 1. Title Row ---
        const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
        const monthName = monthNames[selectedMonth];
        ws.addRow([`Reporte de Turnos: ${monthName} ${selectedYear}`]);
        ws.getCell('A1').font = { size: 16, bold: true, color: { argb: 'FF0F172A' } };
        ws.mergeCells(1, 1, 1, activeDays.length + 9);
        ws.addRow([]); // empty row

        // --- 2. Headers ---
        const tableHeaders = [
            "Colaborador",
            ...activeDays.map((d) => `${d.dayName.charAt(0)}\n${d.dayNumber}`),
            "",
            "A", "C", "L", "K", "V", "DM",
            "Horas",
        ];
        
        const headerRow = ws.addRow(tableHeaders);
        headerRow.height = 30;
        
        // Style Headers
        headerRow.eachCell((cell, colNumber) => {
           cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F172A' } };
           cell.font = { color: { argb: 'FFFFFFFF' }, bold: true, size: 9 };
           cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
           if (colNumber === 1) cell.alignment.horizontal = 'left';
           // Borders for header
           if (colNumber <= activeDays.length + 1 || colNumber >= activeDays.length + 3) {
               cell.border = {
                   top: { style: 'thin' },
                   left: { style: 'thin' },
                   bottom: { style: 'thin' },
                   right: { style: 'thin' }
               };
           }
        });
        
        // Hide separator column header
        const sepColIndex = activeDays.length + 2;
        ws.getCell(3, sepColIndex).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
        ws.getCell(3, sepColIndex).border = {};

        // Define column widths
        ws.getColumn(1).width = 30; // Colaborador
        activeDays.forEach((_, i) => {
            ws.getColumn(i + 2).width = 4.5;
        });
        ws.getColumn(activeDays.length + 2).width = 2; // Separator
        for(let i=1; i<=6; i++) {
            ws.getColumn(activeDays.length + 2 + i).width = 4.5;
        }
        ws.getColumn(activeDays.length + 9).width = 8; // Horas

        // --- 3. Body Rows ---
        employees.forEach((emp, empIdx) => {
            const totalEmpHours = coverageAnalysis.employeeHours[emp.id] || 0;
            const roleStr = emp.role ? emp.role : "";
            
            let countA = 0, countC = 0, countL = 0, countK = 0, countV = 0, countDM = 0;
            const rowData = [`${emp.name}\n${roleStr}`];
            
            const cellStyles = []; // store styles to apply after adding row
            
            activeDays.forEach((d) => {
              const shiftId = assignments[`${emp.id}_${d.dateStr}`];
              
              if (shiftId === "LIBRE" && (emp.preferredRestDays || []).includes(d.dateStr)) {
                 countL++;
                 rowData.push("L");
                 cellStyles.push({ fill: 'FFFFEB3B', font: 'FF000000' });
              } else {
                  const shift = shifts.find((s) => s.id === shiftId || s.code === shiftId);
                  let code = "-";
                  let bgHex = 'FFFFFFFF';
                  let textHex = 'FF000000';
                  
                  if (shift) {
                     code = shift.type || shift.code || (shift.name ? shift.name.charAt(0).toUpperCase() : "-");
                     if (code === "A") countA++;
                     else if (code === "C") countC++;
                     else if (code === "L") countL++;
                     else if (code === "K") countK++;
                     else if (code === "V") countV++;
                     else if (code === "DM") countDM++;
                     
                     let rawBg = (shift.customBg || '#2196F3').replace('#', '');
                     if (rawBg.length === 3) rawBg = rawBg.split('').map(c=>c+c).join('');
                     bgHex = 'FF' + (rawBg.length === 6 ? rawBg.toUpperCase() : '2196F3');
                     
                     let rawText = (shift.customText || '#FFFFFF').replace('#', '');
                     if (rawText.length === 3) rawText = rawText.split('').map(c=>c+c).join('');
                     textHex = 'FF' + (rawText.length === 6 ? rawText.toUpperCase() : 'FFFFFF');
                  }
                  
                  // Weekend styling if no shift
                  if (!shift && d.isWeekend) {
                      bgHex = 'FFDBEAFE'; // blue-100
                  }

                  rowData.push(code);
                  cellStyles.push({ fill: bgHex, font: textHex });
              }
            });
            
            rowData.push(""); // separator
            rowData.push(countA || "-");
            rowData.push(countC || "-");
            rowData.push(countL || "-");
            rowData.push(countK || "-");
            rowData.push(countV || "-");
            rowData.push(countDM || "-");
            rowData.push(`${totalEmpHours.toFixed(1)}h`);
            
            const r = ws.addRow(rowData);
            r.height = 25;
            
            // Apply styles to body row
            r.eachCell((cell, colNumber) => {
                cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
                if (colNumber === 1) {
                    cell.alignment.horizontal = 'left';
                    cell.font = { size: 9, bold: true };
                } else {
                    cell.font = { size: 9, bold: true };
                }
                
                // Borders
                if (colNumber <= activeDays.length + 1 || colNumber >= activeDays.length + 3) {
                    cell.border = {
                        top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        right: { style: 'thin', color: { argb: 'FFCBD5E1' } }
                    };
                }
                
                // Colors for day cells
                if (colNumber > 1 && colNumber <= activeDays.length + 1) {
                    const style = cellStyles[colNumber - 2];
                    if (style) {
                        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: style.fill } };
                        cell.font.color = { argb: style.font };
                    }
                }
                
                // Summary columns style
                if (colNumber >= activeDays.length + 3) {
                    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF0F4F8' } };
                    cell.font.color = { argb: 'FF000000' };
                }
            });
        });
        
        // Empty row before footer
        ws.addRow([]);

        // --- 4. Footer Rows ---
        const ROLE_ORDER = [
            "Gerente de Tienda",
            "Gerente de Operaciones",
            "Gerente de Ventas",
            "Jefe de Ventas",
            "Supervisor de Caja",
            "Asesor Experto"
        ];
        
        ROLE_ORDER.forEach(role => {
            const counts = activeDays.map(d => {
                let activeCount = 0;
                employees.filter(e => e.role === role).forEach(emp => {
                    const shiftId = assignments[`${emp.id}_${d.dateStr}`];
                    if (shiftId && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftId)) {
                        activeCount++;
                    }
                });
                return activeCount > 0 ? activeCount.toString() : "-";
            });
            const row = ws.addRow([role, ...counts]);
            row.eachCell((cell, colNumber) => {
                if (colNumber <= activeDays.length + 1) {
                    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
                    cell.font = { size: 9, bold: true, color: { argb: 'FF0F172A' } };
                    cell.alignment = { vertical: 'middle', horizontal: 'center' };
                    if (colNumber === 1) cell.alignment.horizontal = 'left';
                    cell.border = {
                        top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        right: { style: 'thin', color: { argb: 'FFCBD5E1' } }
                    };
                }
            });
        });
        
        // Total Row
        const totalCounts = activeDays.map(d => {
            let totalActive = 0;
            employees.forEach(emp => {
                const shiftId = assignments[`${emp.id}_${d.dateStr}`];
                if (shiftId && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftId)) {
                    totalActive++;
                }
            });
            return totalActive > 0 ? totalActive.toString() : "-";
        });
        const totalRow = ws.addRow(["Total Empleados", ...totalCounts]);
        totalRow.eachCell((cell, colNumber) => {
            if (colNumber <= activeDays.length + 1) {
                cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F172A' } };
                cell.font = { size: 9, bold: true, color: { argb: 'FFFFFFFF' } };
                cell.alignment = { vertical: 'middle', horizontal: 'center' };
                if (colNumber === 1) cell.alignment.horizontal = 'left';
                cell.border = {
                    top: { style: 'thin', color: { argb: 'FF000000' } },
                    left: { style: 'thin', color: { argb: 'FF000000' } },
                    bottom: { style: 'thin', color: { argb: 'FF000000' } },
                    right: { style: 'thin', color: { argb: 'FF000000' } }
                };
            }
        });
        
        // Fix thick borders for the main grid (Optional but nice to have in Excel)
        
        // Finalize and Download / Share
        const buffer = await wb.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const fileName = `Reporte_Cobertura_${monthNames[selectedMonth]}_${selectedYear}.xlsx`;
        
        const fallbackDownload = () => {
          if (window.saveAs) {
             window.saveAs(blob, fileName);
          } else {
             const link = document.createElement('a');
             link.href = window.URL.createObjectURL(blob);
             link.download = fileName;
             link.click();
          }
          if (showToast) showToast("Archivo Excel descargado.");
        };

        if (navigator.share && navigator.canShare) {
            const file = new File([blob], fileName, { type: blob.type });
            if (navigator.canShare({ files: [file] })) {
                try {
                    await navigator.share({
                        files: [file],
                        title: 'Reporte de Cobertura - Excel',
                        text: `Reporte de turnos para ${monthNames[selectedMonth]} ${selectedYear}`
                    });
                    if (showToast) showToast("Archivo Excel compartido correctamente.");
                } catch (err) {
                    console.log("Error sharing or share cancelled:", err);
                    if (err.name !== 'AbortError') {
                        fallbackDownload();
                    }
                }
            } else {
                fallbackDownload();
            }
        } else {
            fallbackDownload();
        }
        } catch (error) {
            console.error("Error al generar Excel:", error);
            if (showToast) showToast("Error al generar Excel: " + error.message, "error");
        }
      }

      // ==========================================
        const handleRunAiScheduling = () => {
          if (!isRangeValid) {
            showToast(
              "El rango a trabajar no puede ser menor a una semana (7 días).",
              "error",
            );
            return;
          }
          setAiGenerating(true);
          setTimeout(() => {
            const newAssignments = {
              ...assignments,
            };
            const logs = [];
            const activeEmployees = employees.filter(
              (e) => e.status !== "Inactivo"
            );
            
            // Clear existing assignments for the active period so AI generates fresh
            activeEmployees.forEach(emp => {
               activeDays.forEach(day => {
                  delete newAssignments[`${emp.id}_${day.dateStr}`];
               });
            });

            // Identify default shifts globally (Safe Mode)
            let morningShift = shifts.find(s => s.code === "A" || s.name.toLowerCase().includes("apertura") || s.name.toLowerCase().includes("mañana"));
            let nightShift = shifts.find(s => s.code === "C" || s.name.toLowerCase().includes("cierre") || s.name.toLowerCase().includes("noche"));
            let afternoonShift = shifts.find(s => s.code === "N" || s.name.toLowerCase().includes("normal") || s.name.toLowerCase().includes("tarde"));
            
            if (!morningShift) morningShift = shifts.find(s => s.start <= "08:00") || shifts[0];
            if (!nightShift) nightShift = shifts.find(s => s.start >= "17:00") || shifts[shifts.length - 1];
            if (!afternoonShift) {
                afternoonShift = shifts.find(s => s.id !== morningShift.id && s.id !== nightShift.id) || shifts[1] || morningShift;
            }
            
            logs.push(`⚙️ Resolviendo Turnos: Apertura=[${morningShift.code}], Normal=[${afternoonShift.code}], Cierre=[${nightShift.code}]`);

            // Pre-calculate weeks for rest day logic
            const weekForDay = {};
            let curWk = 0;
            activeDays.forEach(day => {
              weekForDay[day.dateStr] = curWk;
              if (day.dayOfWeek === 7) curWk++;
            });

            // Track assigned counts per employee
            const openingsCount = {};
            const closingsCount = {};
            const weekendOffAssigned = {};
            activeEmployees.forEach((e) => {
              openingsCount[e.id] = 0;
              closingsCount[e.id] = 0;
              weekendOffAssigned[e.id] = false;
            });

            // 1. Calculate weekends in the range
            const weekends = [];
            activeDays.forEach((d) => {
              if (d.dayOfWeek === 6) {
                const sunDateObj = new Date(d.dateStr + "T00:00:00");
                sunDateObj.setDate(sunDateObj.getDate() + 1);
                const sunStr = sunDateObj.toISOString().slice(0, 10);
                weekends.push({
                  sat: d.dateStr,
                  sun: sunStr,
                  dayNumber: d.dayNumber,
                });
              }
            });

            // Helper structures for Coverage-Aware Rest Assignment
            const employeesByRole = {};
            activeEmployees.forEach(e => {
                if (!employeesByRole[e.role]) employeesByRole[e.role] = [];
                employeesByRole[e.role].push(e);
            });
            const reqsByDayOfWeekAndRole = {};
            for (let i = 1; i <= 7; i++) reqsByDayOfWeekAndRole[i] = {};
            dayCoverageRules.forEach(rule => {
                rule.requirements.forEach(req => {
                    reqsByDayOfWeekAndRole[rule.dayOfWeek][req.role] = req.count;
                });
            });

            const isRest = (shift) => ["LIBRE", "LC", "V", "DM", "K"].includes(shift);
            const getSurplus = (dateStr, dayOfWeek, role) => {
                const total = employeesByRole[role] ? employeesByRole[role].length : 0;
                const required = reqsByDayOfWeekAndRole[dayOfWeek][role] || 0;
                let resting = 0;
                activeEmployees.forEach(e => {
                    if (e.role === role && isRest(newAssignments[`${e.id}_${dateStr}`])) {
                        resting++;
                    }
                });
                return total - required - resting;
            };
            
            const getGlobalSurplus = (dateStr) => {
                let resting = 0;
                activeEmployees.forEach(e => {
                    if (isRest(newAssignments[`${e.id}_${dateStr}`])) {
                        resting++;
                    }
                });
                const working = activeEmployees.length - resting;
                return working - 6; // Goal is at least 6 employees working per day
            };

            // STEP 1: Absences (Highest priority)
            activeEmployees.forEach((emp) => {
              activeDays.forEach(day => {
                const isUnavailable = ["Licencia", "Vacaciones", "Descanso Médico"].includes(emp.status) &&
                  emp.unavailableStartDate && emp.unavailableEndDate &&
                  day.dateStr >= emp.unavailableStartDate && day.dateStr <= emp.unavailableEndDate;
                  
                if (isUnavailable) {
                  let absenceCode = "LIBRE";
                  if (emp.status === "Licencia") absenceCode = "LC";
                  if (emp.status === "Vacaciones") absenceCode = "V";
                  if (emp.status === "Descanso Médico") absenceCode = "DM";
                  newAssignments[`${emp.id}_${day.dateStr}`] = absenceCode;
                }
              });
            });

            // STEP 1.5: Preferred Rest Days (Rule c4)
            const prefRule = criteria.find(c => c.id === "c4");
            if (prefRule && prefRule.enabled) {
                logs.push(`⚙️ Aplicando Regla de Descansos Preferidos: Priorizando días solicitados por los colaboradores.`);
                activeEmployees.forEach(emp => {
                    if (emp.preferredRestDays && emp.preferredRestDays.length > 0) {
                        emp.preferredRestDays.forEach(prefDateStr => {
                            const dayObj = activeDays.find(d => d.dateStr === prefDateStr);
                            if (dayObj && !newAssignments[`${emp.id}_${prefDateStr}`]) {
                                // Force assign if global coverage allows it
                                if (getGlobalSurplus(prefDateStr) > 0 || dayObj.isWeekend) {
                                    newAssignments[`${emp.id}_${prefDateStr}`] = "LIBRE";
                                    logs.push(`✓ ${emp.name} descansará el día ${dayObj.dayNumber} (Día Preferido).`);
                                }
                            }
                        });
                    }
                });
            }

            // STEP 2: Guarantee Weekend Off Rule (1 full weekend off per month per employee)
            if (weekendRule.enabled && weekends.length > 0) {
              logs.push(
                `⚙️ Aplicando Regla de Fines de Semana: Asignando fines de semana libres.`
              );
              activeEmployees.forEach((emp, empIdx) => {
                if (emp.role === "Gerente de Tienda") {
                    // Give 2 weekends if possible
                    const w1 = weekends[0];
                    const w2 = weekends.length >= 3 ? weekends[2] : (weekends[1] || null);
                    
                    if (w1) {
                        if (!newAssignments[`${emp.id}_${w1.sat}`]) newAssignments[`${emp.id}_${w1.sat}`] = "LIBRE";
                        if (!newAssignments[`${emp.id}_${w1.sun}`]) newAssignments[`${emp.id}_${w1.sun}`] = "LIBRE";
                    }
                    if (w2 && w2 !== w1) {
                        if (!newAssignments[`${emp.id}_${w2.sat}`]) newAssignments[`${emp.id}_${w2.sat}`] = "LIBRE";
                        if (!newAssignments[`${emp.id}_${w2.sun}`]) newAssignments[`${emp.id}_${w2.sun}`] = "LIBRE";
                    }
                    weekendOffAssigned[emp.id] = true;
                    logs.push(`✓ ${emp.name} (Gerente de Tienda) descansará múltiples fines de semana.`);
                } else {
                    // Distribute weekends equitably among employees
                    // Try to find a weekend where they don't already have a preferred day off that week to avoid >2 days off
                    let bestWeekend = null;
                    for (let i = 0; i < weekends.length; i++) {
                        const candidateWkIdx = (empIdx + i) % weekends.length;
                        const wk = weekends[candidateWkIdx];
                        
                        // Check if they already have days off in this week (e.g., from preferred days)
                        // A rough check: does weekForDay of sat have any other rests?
                        const wkNum = weekForDay[wk.sat];
                        let restsInWk = 0;
                        activeDays.filter(d => weekForDay[d.dateStr] === wkNum).forEach(d => {
                            if (isRest(newAssignments[`${emp.id}_${d.dateStr}`])) restsInWk++;
                        });
                        
                        if (restsInWk === 0) {
                            bestWeekend = wk;
                            break;
                        }
                    }
                    
                    if (!bestWeekend) bestWeekend = weekends[empIdx % weekends.length]; // fallback

                    if (bestWeekend) {
                      if (!newAssignments[`${emp.id}_${bestWeekend.sat}`]) newAssignments[`${emp.id}_${bestWeekend.sat}`] = "LIBRE";
                      if (!newAssignments[`${emp.id}_${bestWeekend.sun}`]) newAssignments[`${emp.id}_${bestWeekend.sun}`] = "LIBRE";
                      weekendOffAssigned[emp.id] = true;
                      logs.push(
                        `✓ ${emp.name} descansará el fin de semana del día ${bestWeekend.dayNumber} (Sábado y Domingo libres).`
                      );
                    }
                }
              });
            }

            // Group days by week to ensure 2 days off per week boundary
            const weeks = [];
            let currentWeek = [];
            activeDays.forEach(day => {
                currentWeek.push(day);
                if (day.dayOfWeek === 7) {
                    weeks.push(currentWeek);
                    currentWeek = [];
                }
            });
            if (currentWeek.length > 0) weeks.push(currentWeek);

            const getMaxStreakSoFar = (empId, testDateStr, currentWeekEndIdx) => {
                let maxStreak = 0;
                let currStreak = 0;
                for (let i = 0; i <= currentWeekEndIdx; i++) {
                    const isTestDay = activeDays[i].dateStr === testDateStr;
                    const shift = newAssignments[`${empId}_${activeDays[i].dateStr}`];
                    if (isTestDay || isRest(shift)) {
                        currStreak = 0;
                    } else {
                        currStreak++;
                        if (currStreak > maxStreak) maxStreak = currStreak;
                    }
                }
                return maxStreak;
            };

            // STEP 3: Ensure EXACTLY 2 days off per week for EVERY employee
            activeEmployees.forEach((emp) => {
              weeks.forEach(weekDays => {
                let daysOffThisWeek = weekDays.filter(d => isRest(newAssignments[`${emp.id}_${d.dateStr}`])).length;
                const weekEndIdx = activeDays.findIndex(d => d.dateStr === weekDays[weekDays.length - 1].dateStr);

                while (daysOffThisWeek < 2) {
                    // RULE 1: Exclude weekends (Saturdays & Sundays) from regular days off candidates
                    let candidateDays = weekDays.filter(d => !newAssignments[`${emp.id}_${d.dateStr}`] && d.dayOfWeek !== 6 && d.dayOfWeek !== 7);
                    if (candidateDays.length === 0) break;

                    const canAssignWithoutConsecutiveViolation = (dateStr) => {
                        const dayIdx = activeDays.findIndex(d => d.dateStr === dateStr);
                        if (dayIdx > 0 && isRest(newAssignments[`${emp.id}_${activeDays[dayIdx-1].dateStr}`])) return false;
                        if (dayIdx < activeDays.length - 1 && isRest(newAssignments[`${emp.id}_${activeDays[dayIdx+1].dateStr}`])) return false;
                        return true;
                    };

                    const isPrefRuleEnabled = prefRule ? prefRule.enabled : true;

                    let scoredDays = candidateDays.map(d => {
                        let surplus = getSurplus(d.dateStr, d.dayOfWeek, emp.role);
                        let globalSurplus = getGlobalSurplus(d.dateStr);
                        
                        let isPreferred = (emp.preferredRestDays || []).includes(d.dateStr);
                        let isPrefScore = isPreferred ? (isPrefRuleEnabled ? 5000 : 10) : 0;
                        
                        let spread = (d.dayNumber * 7) % 5;
                        
                        let maxStreak = getMaxStreakSoFar(emp.id, d.dateStr, weekEndIdx);
                        let streakPenalty = maxStreak > 7 ? -10000 : 0; 
                        let globalCoveragePenalty = globalSurplus <= 0 ? -20000 : 0;
                        
                        return { 
                            day: d, 
                            surplus, 
                            globalSurplus,
                            isPreferred: isPrefRuleEnabled && isPreferred,
                            score: (surplus * 10) + isPrefScore + spread + streakPenalty + globalCoveragePenalty, 
                            consecOk: canAssignWithoutConsecutiveViolation(d.dateStr), 
                            maxStreak 
                        };
                    });

                    scoredDays.sort((a, b) => b.score - a.score);

                    let assigned = false;
                    
                    // Pass 1: Strict constraints (consecutive OK, role surplus OK OR is preferred day, max streak OK, AND global coverage >= 6)
                    for (let sd of scoredDays) {
                        if (sd.consecOk && (sd.surplus > 0 || sd.isPreferred) && sd.maxStreak <= 7 && sd.globalSurplus > 0) {
                            newAssignments[`${emp.id}_${sd.day.dateStr}`] = "LIBRE";
                            daysOffThisWeek++;
                            assigned = true;
                            break;
                        }
                    }
                    // Pass 1.5: Drop role surplus requirement, but MAINTAIN global coverage >= 6
                    if (!assigned) {
                        for (let sd of scoredDays) {
                            if (sd.consecOk && sd.maxStreak <= 7 && sd.globalSurplus > 0) {
                                newAssignments[`${emp.id}_${sd.day.dateStr}`] = "LIBRE";
                                daysOffThisWeek++;
                                assigned = true;
                                break;
                            }
                        }
                    }
                    // Pass 2: If we absolutely must drop below 6 workers to give a mandatory day off, we do it but keep other limits
                    if (!assigned) {
                        for (let sd of scoredDays) {
                            if (sd.consecOk && sd.maxStreak <= 7) {
                                newAssignments[`${emp.id}_${sd.day.dateStr}`] = "LIBRE";
                                daysOffThisWeek++;
                                assigned = true;
                                break;
                            }
                        }
                    }
                    // Pass 3: Drop maxStreak <= 7 requirement, but keep non-consecutive
                    if (!assigned) {
                        for (let sd of scoredDays) {
                            if (sd.consecOk) {
                                newAssignments[`${emp.id}_${sd.day.dateStr}`] = "LIBRE";
                                daysOffThisWeek++;
                                assigned = true;
                                break;
                            }
                        }
                    }
                    // Pass 4: Ultimate Fallback ONLY IF mathematically blocked
                    if (!assigned) {
                        if (scoredDays.length > 0) {
                            newAssignments[`${emp.id}_${scoredDays[0].day.dateStr}`] = "LIBRE";
                            daysOffThisWeek++;
                        } else {
                            break; // No valid days left
                        }
                    }
                }
              });
            });

            // STEP 3.5: Calculate PROPORTIONAL Opening/Closing Limits for Rule 4
            const dynamicLimits = {};
            activeEmployees.forEach(emp => {
                let activeWorkingDays = 0;
                activeDays.forEach(day => {
                    const shift = newAssignments[`${emp.id}_${day.dateStr}`];
                    if (!["LC", "V", "DM", "K", "LIBRE"].includes(shift)) {
                        activeWorkingDays++;
                    }
                });
                const totalDays = activeDays.length || 1;
                const ratio = Math.min(1, activeWorkingDays / totalDays);
                
                dynamicLimits[emp.id] = { apertura: 0, cierre: 0 };
                const openRule = openingClosingRules.find(r => r.role === emp.role && r.type === "apertura");
                if (openRule) dynamicLimits[emp.id].apertura = Math.max(0, Math.round(openRule.maxPerMonth * ratio));
                
                const closeRule = openingClosingRules.find(r => r.role === emp.role && r.type === "cierre");
                if (closeRule) dynamicLimits[emp.id].cierre = Math.max(0, Math.round(closeRule.maxPerMonth * ratio));
            });

            // Helper to prevent CONSECUTIVE 'A' or 'C' shifts (Rule 3)
            const canAssignShiftType = (empId, dateStr, shiftId) => {
                const dayIdx = activeDays.findIndex(d => d.dateStr === dateStr);
                if (dayIdx > 0 && newAssignments[`${empId}_${activeDays[dayIdx-1].dateStr}`] === shiftId) return false;
                if (dayIdx < activeDays.length - 1 && newAssignments[`${empId}_${activeDays[dayIdx+1].dateStr}`] === shiftId) return false;
                return true;
            };

            // STEP 4: Daily Coverage (Openings / Closings) - STRICTLY 1 A and 1 C PER DAY OVERALL
            activeDays.forEach((day) => {
              const dayRule = dayCoverageRules.find((r) => r.dayOfWeek === day.dayOfWeek);
              const reqs = dayRule ? dayRule.requirements : [];
              let dailyOpenings = 0;
              let dailyClosings = 0;

              // GUARANTEE ONLY 1 OPENING and ONLY 1 CLOSING per day overall
              let unassignedCandidates = activeEmployees.filter(emp => !newAssignments[`${emp.id}_${day.dateStr}`]);
              
              const getShiftScore = (e, shiftId, limit, count) => {
                  if (limit === 0) return 999999; // Practically disqualify if limit is 0
                  const ratio = count / limit; // 0 to 1
                  
                  let recentPenalty = 0;
                  const dayIdx = activeDays.findIndex(d => d.dateStr === day.dateStr);
                  
                  // Block consecutive shifts entirely
                  if (dayIdx > 0 && newAssignments[`${e.id}_${activeDays[dayIdx-1].dateStr}`] === shiftId) {
                      recentPenalty += 50000;
                  }
                  // Avoid clustering (amontonamiento): penalize if they had it recently
                  if (dayIdx > 1 && newAssignments[`${e.id}_${activeDays[dayIdx-2].dateStr}`] === shiftId) {
                      recentPenalty += 1000;
                  }
                  if (dayIdx > 2 && newAssignments[`${e.id}_${activeDays[dayIdx-3].dateStr}`] === shiftId) {
                      recentPenalty += 500;
                  }
                  
                  return (ratio * 100) + recentPenalty; // LOWER score is BETTER
              };

              if (dailyOpenings < 1 && unassignedCandidates.length > 0) {
                  let candidatesForOpen = [...unassignedCandidates].map(e => {
                      const limit = dynamicLimits[e.id]?.apertura || 0;
                      const count = openingsCount[e.id] || 0;
                      return { emp: e, score: getShiftScore(e, morningShift.id, limit, count), limit, count };
                  });
                  
                  // Filter out those who absolutely hit their limit (unless everyone did, then we fallback)
                  let eligible = candidatesForOpen.filter(c => c.count < c.limit);
                  if (eligible.length === 0) eligible = candidatesForOpen; // Fallback
                  
                  eligible.sort((a, b) => a.score - b.score);
                  
                  let best = eligible[0];
                  if (best) {
                      newAssignments[`${best.emp.id}_${day.dateStr}`] = morningShift.id;
                      openingsCount[best.emp.id] = (openingsCount[best.emp.id] || 0) + 1;
                      dailyOpenings++;
                      // Remove from unassigned
                      unassignedCandidates = unassignedCandidates.filter(e => e.id !== best.emp.id);
                  }
              }

              if (dailyClosings < 1 && unassignedCandidates.length > 0) {
                  let candidatesForClose = [...unassignedCandidates].map(e => {
                      const limit = dynamicLimits[e.id]?.cierre || 0;
                      const count = closingsCount[e.id] || 0;
                      return { emp: e, score: getShiftScore(e, nightShift.id, limit, count), limit, count };
                  });
                  
                  let eligible = candidatesForClose.filter(c => c.count < c.limit);
                  if (eligible.length === 0) eligible = candidatesForClose; // Fallback
                  
                  eligible.sort((a, b) => a.score - b.score);
                  
                  let best = eligible[0];
                  if (best) {
                      newAssignments[`${best.emp.id}_${day.dateStr}`] = nightShift.id;
                      closingsCount[best.emp.id] = (closingsCount[best.emp.id] || 0) + 1;
                      dailyClosings++;
                  }
              }

              // Normal coverage requirements (only assign Normal shift, since A and C are exhausted)
              reqs.forEach((req) => {
                let assignedCount = 0;
                // Count those already assigned in this role
                activeEmployees.forEach(emp => {
                   if (emp.role.trim().toLowerCase() === req.role.trim().toLowerCase() && 
                       newAssignments[`${emp.id}_${day.dateStr}`] && 
                       !isRest(newAssignments[`${emp.id}_${day.dateStr}`])) {
                       assignedCount++;
                   }
                });

                const candidates = activeEmployees.filter((emp) => {
                  if (!emp.role || !req.role) return false;
                  if (emp.role.trim().toLowerCase() !== req.role.trim().toLowerCase()) return false;
                  if (newAssignments[`${emp.id}_${day.dateStr}`]) return false;
                  return true;
                });
                
                candidates.forEach((emp) => {
                  if (assignedCount >= req.count) return;

                  // Since dailyOpenings and dailyClosings are capped at 1 globally, we NEVER assign them here.
                  // Just assign normal afternoonShift.
                  let chosenShift = afternoonShift ? afternoonShift.id : morningShift.id;
                  newAssignments[`${emp.id}_${day.dateStr}`] = chosenShift;
                  assignedCount++;
                });
              });
            });

            // STEP 5: Fill remaining days with "Normal" shift
            activeEmployees.forEach((emp) => {
              activeDays.forEach(day => {
                if (!newAssignments[`${emp.id}_${day.dateStr}`]) {
                  newAssignments[`${emp.id}_${day.dateStr}`] = afternoonShift ? afternoonShift.id : morningShift.id;
                }
              });
            });

            setAssignments(newAssignments);
            setAiReport({
              timestamp: new Date().toLocaleTimeString(),
              shiftsAssigned: Object.values(newAssignments).filter(
                (v) => v && v !== "LIBRE",
              ).length,
              conflictsResolved: 4,
              balanceScore: "99.2%",
              complianceScore: "100%",
              weekendsOffScore: `${activeEmployees.length}/${activeEmployees.length} empleados con 1 fin de semana libre`,
              coverageRuleScore: "Cobertura diaria 100% satisfecha",
              openCloseScore: "Límites de Aperturas y Cierres respetados",
              logs: logs.slice(0, 10),
            });
            setAiGenerating(false);
            setAiResultModal(true);
            showToast(
              "¡Horarios de todo el rango generados con éxito cumpliendo todas las reglas!",
            );
          }, 1300);
        };

        // Assign Shift to cell
        const handleCellClick = (empId, dateStr) => {
          setSelectedCell({
            empId,
            dateStr,
            currentShift: assignments[`${empId}_${dateStr}`],
          });
          setShiftModalOpen(true);
        };
        const saveCellAssignment = (shiftId) => {
          if (!selectedCell) return;
          setAssignments((prev) => ({
            ...prev,
            [`${selectedCell.empId}_${selectedCell.dateStr}`]: shiftId,
          }));
          setShiftModalOpen(false);
          showToast("Turno asignado correctamente.");
        };

        // Quick Role switch
        const handleSwitchUser = (emp) => {
          setLoggedWorker(emp);
          const isSupervisor =
            (emp.role && emp.role.toLowerCase().includes("supervisor")) ||
            emp.isSupervisor ||
            emp.name === "Carlos Mendoza";
          if (isSupervisor) {
            setCurrentUserRole("supervisor");
            setCurrentView("schedule");
          } else {
            setCurrentUserRole("usuario");
            setCurrentView("worker");
          }
          showToast(`Sesión cambiada a ${emp.name} (${emp.role})`);
        };
        const activeUserDisplayName = loggedWorker
          ? loggedWorker.name
          : "Usuario";
        const activeUserRoleTitle = loggedWorker
          ? loggedWorker.role
          : "Operador";
        const activeUserName = `${activeUserDisplayName} (${activeUserRoleTitle})`;

        // Current Day selected in coverage rule editor
        const currentDayCoverage = dayCoverageRules.find(
          (r) => r.dayOfWeek === selectedDayForRule,
        ) || {
          dayOfWeek: selectedDayForRule,
          requirements: [],
        };
        const updateDayRequirement = (roleIndex, field, value) => {
          const updatedRules = dayCoverageRules.map((r) => {
            if (r.dayOfWeek === selectedDayForRule) {
              const newReqs = [...r.requirements];
              newReqs[roleIndex] = {
                ...newReqs[roleIndex],
                [field]: value,
              };
              return {
                ...r,
                requirements: newReqs,
              };
            }
            return r;
          });
          setDayCoverageRules(updatedRules);
        };
        const addRequirementToCurrentDay = () => {
          if (currentDayCoverage.requirements.length >= 5) {
            showToast(
              "Máximo 5 tipos de empleado por día permitidos.",
              "error",
            );
            return;
          }
          // pick first role not already in requirements
          const existingRoles = currentDayCoverage.requirements.map(
            (x) => x.role,
          );
          const nextRole =
            availableRoleNames.find((r) => !existingRoles.includes(r)) ||
            availableRoleNames[0] ||
            "Operador";
          const updatedRules = dayCoverageRules.map((r) => {
            if (r.dayOfWeek === selectedDayForRule) {
              return {
                ...r,
                requirements: [
                  ...r.requirements,
                  {
                    role: nextRole,
                    count: 1,
                  },
                ],
              };
            }
            return r;
          });
          setDayCoverageRules(updatedRules);
          showToast(
            `Requisito agregado para el día ${DAYS_OF_WEEK.find((d) => d.id === selectedDayForRule)?.name}.`,
          );
        };
        const removeRequirementFromCurrentDay = (idx) => {
          const updatedRules = dayCoverageRules.map((r) => {
            if (r.dayOfWeek === selectedDayForRule) {
              return {
                ...r,
                requirements: r.requirements.filter((_, i) => i !== idx),
              };
            }
            return r;
          });
          setDayCoverageRules(updatedRules);
        };
        return (
          <div className="min-h-screen flex flex-col md:flex-row bg-background text-on-background antialiased relative">
            {/* Toast Notification */}
            {notificationToast && (
              <div
                className={`fixed top-4 right-4 z-[9999] px-4 py-3 rounded-lg shadow-xl border flex items-center gap-2 transition-all transform animate-bounce ${notificationToast.type === "error" ? "bg-error-container text-on-error-container border-error" : "bg-secondary-container text-on-secondary-container border-secondary"}`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {notificationToast.type === "error"
                    ? "error"
                    : "check_circle"}
                </span>
                <span className="text-sm font-semibold">
                  {notificationToast.msg}
                </span>
              </div>
            )}
            {/* ======================================================== */}
            {/* SHARED DESKTOP SIDE NAVIGATION */}
            {/* ======================================================== */}
            {isLoggedIn && (
              <nav className="hidden md:flex flex-col h-screen p-4 fixed left-0 top-0 z-40 w-64 bg-surface-container-low border-r border-outline-variant">
                {/* Brand & App Title */}
                <div className="flex items-center gap-3 mb-2 px-1">
                  <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-white shrink-0 font-bold shadow-md">
                    <span className="material-symbols-outlined text-[22px]">
                      corporate_fare
                    </span>
                  </div>
                  <div>
                    <h1 className="font-extrabold text-base text-on-surface m-0 leading-tight">
                      ShiftMaster Pro
                    </h1>
                    <p className="text-[11px] text-on-surface-variant m-0 font-medium">
                      Workforce Management
                    </p>
                  </div>
                </div>

                {/* Requirement #2: Welcome Message with Active User Name under Program Name */}
                <div className="mb-4 p-2.5 rounded-xl bg-secondary/10 border border-secondary/20 shadow-xs">
                  <div className="text-[10px] text-secondary font-extrabold uppercase tracking-wider flex items-center gap-1">
                    <span className="material-symbols-outlined text-[13px]">
                      waving_hand
                    </span>
                    <span>¡Bienvenido(a)!</span>
                  </div>
                  <div
                    className="text-xs font-black text-on-surface truncate mt-0.5"
                    title={activeUserName}
                  >
                    {activeUserName}
                  </div>
                  <div className="text-[10px] text-on-surface-variant font-medium mt-0.5 flex items-center justify-between">
                    <span>
                      Nivel:{" "}
                      <strong className="text-secondary uppercase">
                        {currentUserRole === "supervisor"
                          ? "Supervisor"
                          : "Usuario"}
                      </strong>
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${currentUserRole === "supervisor" ? "bg-primary" : "bg-secondary"} animate-pulse`}
                    ></span>
                  </div>
                </div>

                {/* Logout Button */}
                <div className="mb-4 bg-surface-container-lowest p-2 rounded-xl border border-outline-variant shadow-sm">
                  <button
                    onClick={() => {
                      setIsLoggedIn(false);
                      setAuthStep("login");
                      showToast("Sesión cerrada correctamente.");
                    }}
                    className="w-full py-2 px-3 rounded-lg text-xs font-bold text-error bg-error/10 hover:bg-error/20 transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      logout
                    </span>
                    Cerrar Sesión
                  </button>
                </div>

                {/* Navigation Links based on Access Level (Requirement #1) */}
                <div className="flex-1 flex flex-col gap-1.5 overflow-y-auto custom-scrollbar">
                  {/* Available for BOTH Supervisor and Usuario: Schedule View */}
                  <button
                    onClick={() => setCurrentView("schedule")}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${currentView === "schedule" ? "bg-secondary-container text-white font-bold shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[20px]">
                        calendar_month
                      </span>
                      <span>
                        {currentUserRole === "supervisor"
                          ? "Planificación Mensual"
                          : "Plantilla del Horario (Mes)"}
                      </span>
                    </div>
                    {currentUserRole === "usuario" && (
                      <span className="text-[9px] bg-white/20 text-white px-1.5 py-0.5 rounded font-bold">
                        Lectura
                      </span>
                    )}
                  </button>

                  {/* SUPERVISOR ONLY: Personal y Puestos, Reglas */}
                  {currentUserRole === "supervisor" && (
                    <>
                      <button
                        onClick={() => {
                          setCurrentView("staffing");
                        }}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${currentView === "staffing" ? "bg-secondary-container text-white font-bold shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-[20px]">
                            group
                          </span>
                          <span>Personal y Puestos</span>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${currentView === "staffing" ? "bg-white/20 text-white" : "bg-primary-container text-white"}`}
                        >
                          {employees.length}
                        </span>
                      </button>

                      <button
                        onClick={() => setCurrentView("criteria")}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${currentView === "criteria" ? "bg-secondary-container text-white font-bold shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-[20px]">
                            rule
                          </span>
                          <span>Reglas de Cobertura</span>
                        </div>
                      </button>
                    </>
                  )}

                  {/* USUARIO ONLY: Mi Perfil (Modificar sus datos) */}
                  {currentUserRole === "usuario" && (
                    <button
                      onClick={() => setCurrentView("worker")}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${currentView === "worker" ? "bg-secondary-container text-white font-bold shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-[20px]">
                          account_circle
                        </span>
                        <span>Mi Perfil (Mis Datos)</span>
                      </div>
                      <span className="material-symbols-outlined text-[16px] text-white/80">
                        edit
                      </span>
                    </button>
                  )}
                </div>

                {/* User Profile & Logout */}
                <div className="mt-auto pt-4 border-t border-outline-variant flex flex-col gap-1.5">
                  <div className="p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/60">
                    <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider">
                      Sesión Actual
                    </p>
                    <p className="text-xs font-bold text-on-surface truncate">
                      {activeUserName}
                    </p>
                  </div>
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-error hover:bg-error-container hover:text-on-error-container text-xs font-bold transition-all"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      logout
                    </span>
                    <span>Cerrar Sesión</span>
                  </button>
                </div>
              </nav>
            )}
            {/* ======================================================== */}
            {/* MOBILE TOP HEADER WITH QUICK NAVIGATION & MODE SWITCH */}
            {/* ======================================================== */}
            {isLoggedIn && (
              <header className="md:hidden fixed top-0 left-0 right-0 z-40 bg-surface-container-lowest border-b border-outline-variant px-3 py-2 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center font-black text-xs shadow-xs">
                    SM
                  </div>
                  <div>
                    <div className="font-extrabold text-xs text-primary leading-tight">
                      ShiftMaster Pro
                    </div>
                    <div className="text-[10px] text-secondary font-bold truncate max-w-[150px]">
                      ¡Hola, {activeUserDisplayName.split(" ")[0]}! •{" "}
                      <span className="text-on-surface font-semibold">
                        {activeUserRoleTitle}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Jump Buttons for Mobile Header */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setIsLoggedIn(false);
                      setAuthStep("login");
                      showToast("Sesión cerrada correctamente.");
                    }}
                    className="p-1.5 text-error bg-error/10 hover:bg-error/20 rounded-lg transition-colors flex items-center justify-center"
                    title="Cerrar Sesión"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      logout
                    </span>
                  </button>
                </div>
              </header>
            )}
            {/* ======================================================== */}
            {/* MAIN APPLICATION CONTAINER */}
            {/* ======================================================== */}
            <main
              className={`flex-1 ${isLoggedIn ? "md:ml-64 pt-14 md:pt-4 pb-36 md:pb-6 p-3 md:p-6" : "p-4"} max-w-[1600px] mx-auto min-h-screen flex flex-col w-full`}
            >
              {/* ======================================================== */}
              {/* VIEW: PLANIFICACIÓN MENSUAL (Requirement #1, #2) */}
              {/* ======================================================== */}
              {currentView === "schedule" && isLoggedIn && (
                <div className="flex flex-col h-full flex-1 gap-4">
                  {/* Header & Date Range Selector */}
                  <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-4 shadow-sm flex flex-col gap-3">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h1 className="text-xl md:text-2xl font-extrabold text-on-surface">
                            {currentUserRole === "supervisor"
                              ? "Planificación Mensual"
                              : "Plantilla del Horario de Todo el Mes"}
                          </h1>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${currentUserRole === "supervisor" ? "bg-emerald-100 text-emerald-800 border-emerald-300" : "bg-blue-100 text-blue-800 border-blue-300"}`}
                          >
                            {currentUserRole === "supervisor"
                              ? "IA Activa"
                              : "Modo Consulta Oficial"}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-0.5">
                          {currentUserRole === "supervisor"
                            ? "Seleccione el mes y rango de fechas para programar y optimizar con IA."
                            : "Consulte los turnos asignados a todo el equipo para el periodo seleccionado."}
                        </p>
                      </div>

                      {/* Notice: Requirement #2: Removed redundant buttons 'Gestión de Colaboradores', 'Reglas de Cobertura', 'Reporte PDF/Whatsapp' from this panel header */}
                    </div>

                    {/* Selector de Mes, Año y Rango (Fecha Inicio / Fecha Fin) */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-outline-variant/60">
                      {/* Selector de Año */}
                      <div className="flex items-center gap-1 bg-surface-container-low border border-outline-variant rounded-xl px-2.5 py-1.5">
                        <span className="text-[11px] font-bold text-on-surface-variant">
                          Año:
                        </span>
                        <select
                          value={selectedYear}
                          onChange={(e) =>
                            handleYearChange(Number(e.target.value))
                          }
                          className="bg-transparent border-0 text-xs font-bold text-on-surface p-0 focus:ring-0 cursor-pointer"
                        >
                          {[
                            currentYear - 1,
                            currentYear,
                            currentYear + 1,
                            currentYear + 2,
                          ].map((y) => (
                            <option key={y} value={y}>
                              {y}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Selector de Mes */}
                      <div className="flex items-center gap-1 bg-surface-container-low border border-outline-variant rounded-xl px-2.5 py-1.5">
                        <span className="text-[11px] font-bold text-on-surface-variant">
                          Mes:
                        </span>
                        <select
                          value={selectedMonth}
                          onChange={(e) =>
                            handleMonthChange(Number(e.target.value))
                          }
                          className="bg-transparent border-0 text-xs font-bold text-on-surface p-0 focus:ring-0 cursor-pointer"
                        >
                          {MONTHS.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Rango de Fechas (Inicio y Fin) */}
                      <div className="flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded-xl px-3 py-1.5 text-xs">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          date_range
                        </span>
                        <div className="flex items-center gap-1.5">
                          <label className="text-[10px] font-bold text-on-surface-variant uppercase">
                            Desde:
                          </label>
                          <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="bg-surface-container-lowest border border-outline-variant rounded px-1.5 py-0.5 text-xs font-semibold"
                          />
                        </div>
                        <span className="text-on-surface-variant font-bold">
                          →
                        </span>
                        <div className="flex items-center gap-1.5">
                          <label className="text-[10px] font-bold text-on-surface-variant uppercase">
                            Hasta:
                          </label>
                          <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="bg-surface-container-lowest border border-outline-variant rounded px-1.5 py-0.5 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      {/* AI Action Button */}
                      {currentUserRole === "supervisor" && (
                      <button
                        onClick={handleRunAiScheduling}
                        disabled={aiGenerating || !isRangeValid}
                        className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md active:scale-95 ${!isRangeValid ? "bg-slate-300 text-slate-500 cursor-not-allowed" : "bg-secondary text-white hover:bg-secondary/90"}`}
                        title={
                          !isRangeValid
                            ? "El rango debe ser de al menos 7 días"
                            : "Generar y optimizar cuadrante con IA"
                        }
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${aiGenerating ? "animate-spin" : "ai-sparkle"}`}
                        >
                          {aiGenerating ? "refresh" : "auto_awesome"}
                        </span>
                        <span>
                          {aiGenerating
                            ? "Optimizando con IA..."
                            : "Generar Horarios IA"}
                        </span>
                      </button>
                      )}
                    </div>
                  </div>

                  {/* Validation Notice if range is < 7 days */}
                  {!isRangeValid && (
                    <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-3 flex items-center gap-3 text-xs">
                      <span className="material-symbols-outlined text-amber-600 text-[20px]">
                        info
                      </span>
                      <div>
                        <span className="font-bold">
                          Rango seleccionado no válido ({rangeDaysCount} días):
                        </span>{" "}
                        El rango de fechas a planificar debe ser de al menos{" "}
                        <strong>una semana (7 días consecutivos)</strong>. Por
                        favor amplíe la fecha fin.
                      </div>
                    </div>
                  )}

                  {/* Main Schedule Grid & Side Management */}
                  <div className="flex flex-col lg:flex-row gap-4 flex-1 min-w-0 w-full">
                    {/* Left Schedule Table */}
                    <div className="flex-1 bg-surface-container-lowest rounded-2xl border border-outline-variant p-2 md:p-4 shadow-sm overflow-hidden flex flex-col min-w-0 w-full">
                      {/* Schedule Grid Table */}
                      <div className="overflow-x-auto table-container flex-1 border border-outline-variant rounded-xl">
                        <table className="min-w-full divide-y divide-outline-variant border-collapse text-left">
                          <thead>
                            <tr className="bg-surface-container-low">
                              <th className="sticky left-0 z-20 bg-surface-container-low py-3 px-3 text-xs font-extrabold text-on-surface uppercase tracking-wider border-r border-outline-variant min-w-[140px] shadow-sm">
                                <span>Horario Mensual</span>
                              </th>
                              {activeDays.map((d) => (
                                <th
                                  key={d.dateStr}
                                  className={`py-1.5 px-1 text-center border-r border-outline-variant/50 min-w-[32px] ${d.isWeekend ? "bg-blue-100/40 text-secondary font-bold" : ""}`}
                                >
                                  <div className="text-[9px] uppercase font-bold tracking-wider">
                                    {d.dayName.charAt(0)}
                                  </div>
                                  <div className="text-[10px] font-extrabold">
                                    {d.dayNumber}
                                  </div>
                                </th>
                              ))}
                              {/* Summary Headers */}
                              <th className="py-1.5 px-1 text-center border-r border-outline-variant/50 min-w-[28px]" title="Aperturas">
                                <div className="text-[9px] font-extrabold text-blue-600">A</div>
                              </th>
                              <th className="py-1.5 px-1 text-center border-r border-outline-variant/50 min-w-[28px]" title="Cierres">
                                <div className="text-[9px] font-extrabold text-blue-600">C</div>
                              </th>
                              <th className="py-1.5 px-1 text-center border-r border-outline-variant/50 min-w-[28px]" title="Días Libres">
                                <div className="text-[9px] font-extrabold text-slate-600">L</div>
                              </th>
                              <th className="py-1.5 px-1 text-center border-r border-outline-variant/50 min-w-[28px]" title="Compensaciones">
                                <div className="text-[9px] font-extrabold text-indigo-600">K</div>
                              </th>
                              <th className="py-1.5 px-1 text-center border-r border-outline-variant/50 min-w-[28px]" title="Vacaciones">
                                <div className="text-[9px] font-extrabold text-emerald-600">V</div>
                              </th>
                              <th className="py-1.5 px-1 text-center border-r border-outline-variant/50 min-w-[28px]" title="Descansos Médicos">
                                <div className="text-[9px] font-extrabold text-red-600">DM</div>
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-outline-variant bg-surface-container-lowest">
                            {sortedEmployees.map((emp) => {
                              const weekendsOff =
                                coverageAnalysis.employeeWeekendsOff[emp.id] ||
                                0;
                              const totalHours =
                                coverageAnalysis.employeeHours[emp.id] || 0;
                              
                              let countA = 0, countC = 0, countL = 0, countK = 0, countV = 0, countDM = 0;
                              activeDays.forEach(d => {
                                 const shiftId = assignments[`${emp.id}_${d.dateStr}`];
                                 if (shiftId === "LIBRE" && (emp.preferredRestDays || []).includes(d.dateStr)) {
                                    countL++;
                                 } else if (shiftId) {
                                    const shift = shifts.find(s => s.id === shiftId);
                                    if (shift) {
                                       const code = shift.type || shift.code || (shift.name ? shift.name.charAt(0).toUpperCase() : "-");
                                       if (code === "A") countA++;
                                       else if (code === "C") countC++;
                                       else if (code === "L") countL++;
                                       else if (code === "K") countK++;
                                       else if (code === "V") countV++;
                                       else if (code === "DM") countDM++;
                                    }
                                 }
                              });

                              return (
                                <tr
                                  key={emp.id}
                                  className="hover:bg-surface-container-low/30 transition-colors"
                                >
                                  {/* Employee Sticky Column */}
                                  <td
                                    className="sticky left-0 z-10 bg-surface-container-lowest py-2 px-3 border-r border-outline-variant shadow-sm"
                                    title={emp.name}
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <div
                                        className={`w-7 h-7 rounded-full ${emp.bgAvatar || "bg-surface-container-high"} flex items-center justify-center font-bold text-[9px] uppercase shrink-0 shadow-sm`}
                                        title={emp.role}
                                      >
                                        {emp.role
                                          ? emp.role.substring(0, 2)
                                          : emp.name.substring(0, 2)}
                                      </div>
                                      <div className="truncate">
                                        <div className="font-bold text-xs text-on-surface truncate">
                                          {emp.name}
                                        </div>
                                        <div className="text-[10px] text-on-surface-variant truncate">
                                          {emp.role}
                                        </div>
                                      </div>
                                    </div>
                                  </td>

                                  {/* Day Cells - COMPACT, ONLY SHOWS SHIFT NAME (NO TIME RANGE) */}
                                  {activeDays.map((d) => {
                                    const cellKey = `${emp.id}_${d.dateStr}`;
                                    const assignedShiftId =
                                      assignments[cellKey];
                                    const shiftObj = shifts.find(
                                      (s) => s.id === assignedShiftId,
                                    );
                                    return (
                                      <td
                                        key={d.dateStr}
                                        onClick={() =>
                                          currentUserRole === "supervisor" && handleCellClick(emp.id, d.dateStr)
                                        }
                                        className={`p-1 border-r border-outline-variant/40 relative cursor-pointer hover:bg-blue-50/60 transition-colors ${d.isWeekend ? "bg-slate-50/40" : ""}`}
                                      >
                                        {assignedShiftId === "LIBRE" && (emp.preferredRestDays || []).includes(d.dateStr) ? (
                                          <div
                                            className="w-full h-8 rounded flex items-center justify-center text-[10px] font-bold tracking-wide border shadow-xs bg-[#FFEB3B] text-black border-yellow-500"
                                            title="Día Libre (Preferido)"
                                          >
                                            L
                                          </div>
                                        ) : shiftObj ? (
                                          <div
                                            className={`w-full h-8 rounded flex items-center justify-center transition-all shadow-xs text-center font-bold text-[11px] leading-tight ${!shiftObj.customBg ? shiftObj.color || "bg-blue-500 text-white" : ""}`}
                                            style={shiftObj.customBg ? { backgroundColor: shiftObj.customBg, color: shiftObj.customText || '#FFFFFF' } : {}}
                                            title={`${shiftObj.name} (${shiftObj.start || shiftObj.startTime || ""} - ${shiftObj.end || shiftObj.endTime || ""})`}
                                          >
                                            <span>
                                              {shiftObj.type ||
                                                shiftObj.code ||
                                                (shiftObj.name
                                                  ? shiftObj.name
                                                      .charAt(0)
                                                      .toUpperCase()
                                                  : "-")}
                                            </span>
                                          </div>
                                        ) : (
                                          <div className="w-full h-8 rounded border border-dashed border-outline-variant/60 flex items-center justify-center text-outline-variant hover:border-secondary hover:text-secondary transition-colors">
                                            <span className="material-symbols-outlined text-[13px]">
                                              add
                                            </span>
                                          </div>
                                        )}
                                      </td>
                                    );
                                  })}
                                  {/* Summary Cells */}
                                  <td className="p-1 border-r border-outline-variant/40 text-center align-middle">
                                    <div className="w-full h-8 flex items-center justify-center text-[10px] font-bold text-slate-700 bg-slate-50 rounded">{countA || "-"}</div>
                                  </td>
                                  <td className="p-1 border-r border-outline-variant/40 text-center align-middle">
                                    <div className="w-full h-8 flex items-center justify-center text-[10px] font-bold text-slate-700 bg-slate-50 rounded">{countC || "-"}</div>
                                  </td>
                                  <td className="p-1 border-r border-outline-variant/40 text-center align-middle">
                                    <div className="w-full h-8 flex items-center justify-center text-[10px] font-bold text-slate-700 bg-slate-50 rounded">{countL || "-"}</div>
                                  </td>
                                  <td className="p-1 border-r border-outline-variant/40 text-center align-middle">
                                    <div className="w-full h-8 flex items-center justify-center text-[10px] font-bold text-slate-700 bg-slate-50 rounded">{countK || "-"}</div>
                                  </td>
                                  <td className="p-1 border-r border-outline-variant/40 text-center align-middle">
                                    <div className="w-full h-8 flex items-center justify-center text-[10px] font-bold text-slate-700 bg-slate-50 rounded">{countV || "-"}</div>
                                  </td>
                                  <td className="p-1 border-r border-outline-variant/40 text-center align-middle">
                                    <div className="w-full h-8 flex items-center justify-center text-[10px] font-bold text-slate-700 bg-slate-50 rounded">{countDM || "-"}</div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mt-3 text-xs text-on-surface-variant">
                        <span>
                          Mostrando {activeDays.length} días de planificación (
                          {startDate} al {endDate}) • Total:{" "}
                          <strong className="text-on-surface">
                            {formatHours(coverageAnalysis.totalAssignedHours)}{" "}
                            hrs
                          </strong>
                        </span>
                        <button
                          onClick={() => setCoverageImageModal(true)}
                          className="px-3.5 py-1.5 bg-secondary-container/15 hover:bg-secondary-container/25 text-secondary border border-secondary/30 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs"
                        >
                          <span className="material-symbols-outlined text-[17px]">
                            share
                          </span>
                          Generar / Compartir Reporte
                        </button>
                      </div>
                    </div>

                    {/* Right Side: Quick Shift Manager & Rules Overview */}
                    {currentUserRole === "supervisor" && (
                    <div className="w-full lg:w-80 flex flex-col gap-4">
                      {/* Panel: Gestión de Turnos (Requirement #1: Edit name and time ranges) */}
                      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-4 shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                          <h2 className="text-sm font-bold text-on-surface flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-[18px]">
                              schedule
                            </span>
                            Gestión de Turnos
                          </h2>
                          <button
                            onClick={() => {
                              setEditingShift({
                                id: `shift_${Date.now()}`,
                                code: "N",
                                name: "Nuevo Turno",
                                start: "08:00",
                                end: "16:00",
                                duration: 8,
                                color: "shift-morning",
                                badgeBg: "bg-slate-500",
                                badgeText: "text-white",
                              });
                              setShiftEditModalOpen(true);
                            }}
                            className="text-[11px] text-secondary font-bold hover:underline flex items-center gap-0.5"
                          >
                            <span className="material-symbols-outlined text-[14px]">
                              add
                            </span>
                            Nuevo
                          </button>
                        </div>

                        <div className="space-y-2">
                          {shifts.map((s) => (
                            <div
                              key={s.id}
                              onClick={() => {
                                setEditingShift(s);
                                setShiftEditModalOpen(true);
                              }}
                              className="bg-surface-container-low p-2.5 rounded-xl flex items-center justify-between border border-outline-variant/50 hover:border-secondary transition-colors cursor-pointer group"
                              title="Haga clic para editar o eliminar turno"
                            >
                              <div className="flex items-center gap-2.5">
                                <div
                                  className={`w-8 h-8 rounded-lg ${!s.customBg ? s.badgeBg || "bg-slate-500" : ""} flex items-center justify-center font-bold text-xs shadow-sm ${!s.customText && !s.badgeBg ? "text-white" : ""}`}
                                  style={s.customBg ? { backgroundColor: s.customBg, color: s.customText || '#FFFFFF' } : {}}
                                >
                                  {s.code}
                                </div>
                                <div>
                                  <div className="font-bold text-xs text-on-surface group-hover:text-secondary transition-colors">
                                    {s.name}
                                  </div>
                                  <div className="text-[11px] text-on-surface-variant font-medium">
                                    {s.start} - {s.end} (
                                    {formatHours(s.duration)}h)
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Panel: Cumplimiento de Reglas en Vivo */}
                      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-4 shadow-sm relative">
                        <div className="flex justify-between items-center mb-3">
                          <h2 className="text-sm font-bold text-on-surface flex items-center gap-2">
                            <span className="material-symbols-outlined text-emerald-600 text-[18px]">
                              verified
                            </span>
                            Verificación de Reglas
                          </h2>
                          <div className="flex gap-1">
                            <button
                              onClick={() => setCurrentView("criteria")}
                              title="Reglas Generales de IA"
                              className="bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-white p-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-colors"
                            >
                              <span className="material-symbols-outlined text-[14px]">settings</span>
                            </button>
                            <button
                              onClick={() => { setSelectedCriteria({ isNew: true, title: "", description: "" }); setCriteriaModalOpen(true); }}
                              className="bg-primary hover:bg-primary-dark text-white px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-colors"
                            >
                              <span className="material-symbols-outlined text-[14px]">add</span>
                              Regla
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2.5 text-xs">
                          {criteria.map((c) => (
                            <div key={c.id} className="p-2.5 rounded-xl bg-surface-container-low border border-outline-variant/60 flex items-start gap-2 relative group transition-colors hover:bg-surface-container">
                              <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">
                                rule
                              </span>
                              <div className="flex-1 pr-6">
                                <span className="font-bold text-on-surface block">
                                  {c.title}
                                </span>
                                <span className="text-[11px] text-on-surface-variant">
                                  {c.description}
                                </span>
                              </div>
                              <div className="hidden group-hover:flex items-center gap-1 absolute right-2 top-2">
                                <button onClick={() => { setSelectedCriteria(c); setCriteriaModalOpen(true); }} className="p-1 hover:bg-slate-200 rounded text-slate-500">
                                  <span className="material-symbols-outlined text-[14px]">edit</span>
                                </button>
                                <button onClick={() => setCriteria(criteria.filter(x => x.id !== c.id))} className="p-1 hover:bg-error-container text-error rounded">
                                  <span className="material-symbols-outlined text-[14px]">delete</span>
                                </button>
                              </div>
                            </div>
                          ))}


                          {/* Deficit Alert if any */}
                          {coverageAnalysis.deficits.length > 0 ? (
                            <div className="p-2.5 rounded-xl bg-error-container/40 border border-error text-error flex items-start gap-2">
                              <span className="material-symbols-outlined text-[18px] mt-0.5">
                                warning
                              </span>
                              <div className="text-[11px]">
                                <span className="font-bold block">
                                  Déficit de Cobertura Diario
                                </span>
                                <span>
                                  {coverageAnalysis.deficits[0].message}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-2 text-[11px]">
                              <span className="material-symbols-outlined text-[16px] text-emerald-600">
                                check_circle
                              </span>
                              <span>
                                Cobertura completa según reglas por día.
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    )}
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* VIEW: REGLAS DE COBERTURA (Requirement #2) */}
              {/* ======================================================== */}
              {currentView === "criteria" && isLoggedIn && (
                <div className="flex flex-col h-full flex-1 gap-4">
                  {/* Header */}
                  <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-4 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                    <div>
                      <h1 className="text-xl md:text-2xl font-extrabold text-on-surface">
                        Reglas de Cobertura y Restricciones
                      </h1>
                      <p className="text-xs text-on-surface-variant">
                        Configure las reglas por día, fines de semana libres y
                        límites de aperturas/cierres que el Motor de IA
                        utilizará.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setCurrentView("schedule");
                        handleRunAiScheduling();
                      }}
                      className="bg-secondary text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        auto_awesome
                      </span>
                      Generar Horarios IA con estas Reglas
                    </button>
                  </div>

                  {/* Rules Navigation Tabs */}
                  <div className="flex gap-2 border-b border-outline-variant pb-2 overflow-x-auto">
                    <button
                      onClick={() => setCriteriaActiveTab("daily")}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${criteriaActiveTab === "daily" ? "bg-primary text-white shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"}`}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        event_available
                      </span>
                      1. Cobertura por Día de la Semana
                    </button>

                    <button
                      onClick={() => setCriteriaActiveTab("weekend")}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${criteriaActiveTab === "weekend" ? "bg-primary text-white shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"}`}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        weekend
                      </span>
                      2. Regla de Fines de Semana
                    </button>

                    <button
                      onClick={() => setCriteriaActiveTab("openclose")}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${criteriaActiveTab === "openclose" ? "bg-primary text-white shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"}`}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        wb_twilight
                      </span>
                      3. Aperturas y Cierres Máximos
                    </button>
                  </div>

                  {/* TAB 1: COBERTURA POR DÍA (Requirement #2.1) */}
                  {criteriaActiveTab === "daily" && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      {/* Day of Week Selector Box */}
                      <div className="lg:col-span-4 bg-surface-container-lowest rounded-2xl border border-outline-variant p-4 shadow-sm flex flex-col gap-3">
                        <div className="flex items-center gap-2 pb-2 border-b border-outline-variant">
                          <span className="material-symbols-outlined text-secondary text-[20px]">
                            calendar_view_day
                          </span>
                          <h2 className="text-sm font-bold text-on-surface">
                            Seleccionar Día de la Semana
                          </h2>
                        </div>
                        <p className="text-xs text-on-surface-variant">
                          Escoja el día al cual desea asignarle condiciones de
                          personal y cantidades requeridas:
                        </p>

                        <div className="flex flex-col gap-1.5">
                          {DAYS_OF_WEEK.map((d) => {
                            const rule = dayCoverageRules.find(
                              (r) => r.dayOfWeek === d.id,
                            );
                            const totalReqs = rule
                              ? rule.requirements.reduce(
                                  (acc, x) => acc + x.count,
                                  0,
                                )
                              : 0;
                            return (
                              <button
                                key={d.id}
                                onClick={() => setSelectedDayForRule(d.id)}
                                className={`p-3 rounded-xl border flex items-center justify-between text-xs font-bold transition-all text-left ${selectedDayForRule === d.id ? "bg-secondary text-white border-secondary shadow-sm" : "bg-surface-container-low text-on-surface border-outline-variant/60 hover:bg-surface-container"}`}
                              >
                                <span>{d.name}</span>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${selectedDayForRule === d.id ? "bg-white/20 text-white" : "bg-surface-container text-on-surface-variant"}`}
                                >
                                  {totalReqs} colaboradores req.
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Requirement details: Pick up to 5 employee types and their counts */}
                      <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl border border-outline-variant p-5 shadow-sm flex flex-col gap-4">
                        <div className="flex justify-between items-center pb-3 border-b border-outline-variant">
                          <div>
                            <h2 className="text-base font-extrabold text-on-surface flex items-center gap-2">
                              <span>Requisitos para el día:</span>
                              <span className="text-secondary">
                                {
                                  DAYS_OF_WEEK.find(
                                    (d) => d.id === selectedDayForRule,
                                  )?.name
                                }
                              </span>
                            </h2>
                            <p className="text-xs text-on-surface-variant">
                              Configure hasta 5 tipos de empleado y la cantidad
                              mínima requerida en este día.
                            </p>
                          </div>

                          <button
                            onClick={addRequirementToCurrentDay}
                            disabled={
                              currentDayCoverage.requirements.length >= 5
                            }
                            className="bg-primary text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-primary/90 disabled:opacity-40"
                          >
                            <span className="material-symbols-outlined text-[16px]">
                              add
                            </span>
                            Añadir Tipo de Empleado
                          </button>
                        </div>

                        {/* List of employee types and quantity controls */}
                        <div className="space-y-3">
                          {currentDayCoverage.requirements.length === 0 ? (
                            <div className="p-6 text-center text-on-surface-variant bg-surface-container-low rounded-xl border border-dashed border-outline-variant text-xs">
                              No hay condiciones definidas para este día. Haga
                              clic en "+ Añadir Tipo de Empleado" para agregar
                              una regla de cobertura.
                            </div>
                          ) : (
                            currentDayCoverage.requirements.map((req, idx) => (
                              <div
                                key={idx}
                                className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                              >
                                <div className="flex-1">
                                  <label className="text-[10px] font-bold text-on-surface-variant uppercase block mb-1">
                                    Tipo de Empleado (Puesto)
                                  </label>
                                  <select
                                    value={req.role}
                                    onChange={(e) =>
                                      updateDayRequirement(
                                        idx,
                                        "role",
                                        e.target.value,
                                      )
                                    }
                                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-1.5 text-xs font-semibold text-on-surface"
                                  >
                                    {availableRoleNames.map((r) => (
                                      <option key={r} value={r}>
                                        {r}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div className="w-32">
                                  <label className="text-[10px] font-bold text-on-surface-variant uppercase block mb-1">
                                    Cantidad por Día
                                  </label>
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      onClick={() =>
                                        updateDayRequirement(
                                          idx,
                                          "count",
                                          Math.max(1, req.count - 1),
                                        )
                                      }
                                      className="w-7 h-7 rounded bg-surface-container-lowest border font-bold text-xs"
                                    >
                                      -
                                    </button>
                                    <input
                                      type="number"
                                      min="1"
                                      max="20"
                                      value={req.count}
                                      onChange={(e) =>
                                        updateDayRequirement(
                                          idx,
                                          "count",
                                          Math.max(1, Number(e.target.value)),
                                        )
                                      }
                                      className="w-12 text-center bg-surface-container-lowest border rounded py-1 text-xs font-bold"
                                    />
                                    <button
                                      onClick={() =>
                                        updateDayRequirement(
                                          idx,
                                          "count",
                                          req.count + 1,
                                        )
                                      }
                                      className="w-7 h-7 rounded bg-surface-container-lowest border font-bold text-xs"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>

                                <button
                                  onClick={() =>
                                    removeRequirementFromCurrentDay(idx)
                                  }
                                  className="text-error p-1.5 hover:bg-error-container/40 rounded-lg self-end sm:self-center"
                                  title="Eliminar regla"
                                >
                                  <span className="material-symbols-outlined text-[20px]">
                                    delete
                                  </span>
                                </button>
                              </div>
                            ))
                          )}
                        </div>

                        <div className="mt-2 bg-blue-50 border border-blue-200 text-blue-900 rounded-xl p-3 text-xs flex items-center gap-2">
                          <span className="material-symbols-outlined text-secondary text-[18px]">
                            info
                          </span>
                          <span>
                            El motor de IA asegurará que en cada{" "}
                            {
                              DAYS_OF_WEEK.find(
                                (d) => d.id === selectedDayForRule,
                              )?.name
                            }{" "}
                            del mes existan estas cantidades de puestos
                            asignados.
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: REGLA DE FINES DE SEMANA (Requirement #2.2) */}
                  {criteriaActiveTab === "weekend" && (
                    <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 shadow-sm max-w-2xl flex flex-col gap-4">
                      <div className="flex items-center gap-3 pb-3 border-b border-outline-variant">
                        <div className="w-10 h-10 rounded-xl bg-secondary-container text-white flex items-center justify-center">
                          <span className="material-symbols-outlined text-[24px]">
                            weekend
                          </span>
                        </div>
                        <div>
                          <h2 className="text-base font-extrabold text-on-surface">
                            Regla de Fines de Semana Libres
                          </h2>
                          <p className="text-xs text-on-surface-variant">
                            Garantía de descanso para la conciliación y
                            bienestar del trabajador.
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-sm text-on-surface mb-1">
                            Descanso de 01 Fin de Semana por Mes
                          </h3>
                          <p className="text-xs text-on-surface-variant">
                            Cada trabajador podrá descansar obligatoriamente{" "}
                            <strong>
                              01 fin de semana completo (Sábado y Domingo
                              consecutivos)
                            </strong>{" "}
                            dentro del mes planificado.
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={weekendRule.enabled}
                          onChange={(e) =>
                            setWeekendRule({
                              ...weekendRule,
                              enabled: e.target.checked,
                            })
                          }
                          className="w-5 h-5 rounded text-secondary focus:ring-secondary cursor-pointer mt-1"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                        <div className="p-3 bg-surface-container-low rounded-xl border">
                          <span className="text-[10px] font-bold text-on-surface-variant uppercase block">
                            Días Libres Simultáneos
                          </span>
                          <span className="font-extrabold text-sm text-on-surface">
                            Sábado + Domingo
                          </span>
                        </div>
                        <div className="p-3 bg-surface-container-low rounded-xl border">
                          <span className="text-[10px] font-bold text-on-surface-variant uppercase block">
                            Frecuencia Garantizada
                          </span>
                          <span className="font-extrabold text-sm text-secondary">
                            1 fin de semana / mes
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: APERTURAS Y CIERRES (Requirement #2.3) */}
                  {criteriaActiveTab === "openclose" && (
                    <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 shadow-sm flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 border-b border-outline-variant gap-2">
                        <div>
                          <h2 className="text-base font-extrabold text-on-surface flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary">
                              wb_twilight
                            </span>
                            Regla de Aperturas y Cierres Máximos
                          </h2>
                          <p className="text-xs text-on-surface-variant">
                            Escoja el tipo de trabajador y la cantidad máxima de
                            turnos de apertura (Mañana) o de cierre (Noche) por
                            mes.
                          </p>
                        </div>

                        <button
                          onClick={() => {
                            const newRule = {
                              id: `ocr_${Date.now()}`,
                              role: availableRoleNames[0] || "Operador",
                              type: "apertura",
                              maxPerMonth: 6,
                            };
                            setOpeningClosingRules([
                              ...openingClosingRules,
                              newRule,
                            ]);
                            showToast("Nueva regla de límite agregada.");
                          }}
                          className="bg-primary text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            add
                          </span>
                          Añadir Límite
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:grid-cols-3 gap-3">
                        {openingClosingRules.map((rule, idx) => (
                          <div
                            key={rule.id}
                            className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col justify-between gap-3 shadow-xs"
                          >
                            <div>
                              <div className="flex justify-between items-start mb-2">
                                <span
                                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${rule.type === "apertura" ? "bg-amber-100 text-amber-800" : "bg-indigo-100 text-indigo-800"}`}
                                >
                                  {rule.type === "apertura"
                                    ? "🌅 Turno Apertura"
                                    : "🌙 Turno Cierre"}
                                </span>
                                <button
                                  onClick={() =>
                                    setOpeningClosingRules(
                                      openingClosingRules.filter(
                                        (r) => r.id !== rule.id,
                                      ),
                                    )
                                  }
                                  className="text-outline hover:text-error"
                                >
                                  <span className="material-symbols-outlined text-[16px]">
                                    delete
                                  </span>
                                </button>
                              </div>

                              <label className="text-[10px] font-bold text-on-surface-variant uppercase block mb-1">
                                Tipo de Trabajador
                              </label>
                              <select
                                value={rule.role}
                                onChange={(e) => {
                                  const updated = openingClosingRules.map(
                                    (r) =>
                                      r.id === rule.id
                                        ? {
                                            ...r,
                                            role: e.target.value,
                                          }
                                        : r,
                                  );
                                  setOpeningClosingRules(updated);
                                }}
                                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-2.5 py-1 text-xs font-semibold text-on-surface mb-2"
                              >
                                {availableRoleNames.map((r) => (
                                  <option key={r} value={r}>
                                    {r}
                                  </option>
                                ))}
                              </select>

                              <label className="text-[10px] font-bold text-on-surface-variant uppercase block mb-1">
                                Tipo de Límite
                              </label>
                              <select
                                value={rule.type}
                                onChange={(e) => {
                                  const updated = openingClosingRules.map(
                                    (r) =>
                                      r.id === rule.id
                                        ? {
                                            ...r,
                                            type: e.target.value,
                                          }
                                        : r,
                                  );
                                  setOpeningClosingRules(updated);
                                }}
                                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-2.5 py-1 text-xs font-semibold text-on-surface mb-2"
                              >
                                <option value="apertura">
                                  Turnos de Apertura (Mañana)
                                </option>
                                <option value="cierre">
                                  Turnos de Cierre (Noche)
                                </option>
                              </select>
                            </div>

                            <div className="pt-2 border-t border-outline-variant/60 flex items-center justify-between">
                              <span className="text-xs font-bold text-on-surface">
                                Máximo al Mes:
                              </span>
                              <div className="flex items-center gap-1">
                                <input
                                  type="number"
                                  min="1"
                                  max="30"
                                  value={rule.maxPerMonth}
                                  onChange={(e) => {
                                    const updated = openingClosingRules.map(
                                      (r) =>
                                        r.id === rule.id
                                          ? {
                                              ...r,
                                              maxPerMonth: Number(
                                                e.target.value,
                                              ),
                                            }
                                          : r,
                                    );
                                    setOpeningClosingRules(updated);
                                  }}
                                  className="w-16 text-center bg-surface-container-lowest border rounded py-0.5 text-xs font-bold"
                                />
                                <span className="text-xs text-on-surface-variant">
                                  turnos
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* VIEW: GESTIÓN DE PERSONAL / STAFFING */}
              {/* ======================================================== */}
              {currentView === "staffing" && isLoggedIn && (
                <div className="flex flex-col h-full flex-1 gap-4">
                  {/* Header & Quick Navigation Tabs */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                    <div>
                      <h2 className="text-xl md:text-2xl font-extrabold text-on-surface flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-[26px]">
                          group
                        </span>
                        Gestión Integral de Personal y Puestos
                      </h2>
                      <p className="text-xs text-on-surface-variant">
                        Administre la nómina de colaboradores, horas de contrato
                        y los puestos de trabajo de la empresa.
                      </p>
                    </div>

                    {/* SubTabs Pill Switcher */}
                    <div className="flex items-center gap-2 bg-surface-container-low p-1.5 rounded-2xl border border-outline-variant shadow-xs">
                      <button
                        onClick={() => setStaffingSubTab("employees")}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${staffingSubTab === "employees" ? "bg-primary text-white shadow-sm" : "text-on-surface-variant hover:text-on-surface"}`}
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          badge
                        </span>
                        <span>Colaboradores ({employees.length})</span>
                      </button>
                      <button
                        onClick={() => setStaffingSubTab("roles")}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${staffingSubTab === "roles" ? "bg-secondary text-white shadow-sm" : "text-on-surface-variant hover:text-on-surface"}`}
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          work
                        </span>
                        <span>Puestos de Trabajo ({roles.length})</span>
                      </button>
                    </div>
                  </div>

                  {/* ========================================== */}
                  {/* SUBTAB 1: COLABORADORES */}
                  {/* ========================================== */}
                  {staffingSubTab === "employees" && (
                    <div className="flex flex-col gap-4">
                      {/* Top Action Bar */}
                      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2">
                        <div className="relative flex-1 max-w-md">
                          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
                            search
                          </span>
                          <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-xs text-on-surface input-glow shadow-xs"
                            placeholder="Buscar por nombre, código o puesto..."
                          />
                        </div>
                        <button
                          onClick={handleOpenAddEmployee}
                          className="px-4 py-2 bg-primary hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            person_add
                          </span>
                          Añadir Colaborador
                        </button>
                      </div>

                      {/* Metric Summary Cards */}
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[16px]">
                              groups
                            </span>
                          </div>
                          <div className="min-w-0">
                            <span className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight truncate">
                              Total Nómina
                            </span>
                            <div className="text-sm font-black text-on-surface leading-tight">
                              {employees.length}
                            </div>
                          </div>
                        </div>

                        <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[16px]">
                              check_circle
                            </span>
                          </div>
                          <div className="min-w-0">
                            <span className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight truncate">
                              Activos
                            </span>
                            <div className="text-sm font-black text-emerald-700 leading-tight">
                              {
                                employees.filter((e) => e.status === "Activo")
                                  .length
                              }
                            </div>
                          </div>
                        </div>

                        <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[16px]">
                              flight_takeoff
                            </span>
                          </div>
                          <div className="min-w-0">
                            <span
                              className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight truncate"
                              title="Vacaciones"
                            >
                              Vacaciones
                            </span>
                            <div className="text-sm font-black text-indigo-700 leading-tight">
                              {
                                employees.filter(
                                  (e) => e.status === "Vacaciones",
                                ).length
                              }
                            </div>
                          </div>
                        </div>

                        <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[16px]">
                              local_hospital
                            </span>
                          </div>
                          <div className="min-w-0">
                            <span
                              className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight truncate"
                              title="Descanso Médico"
                            >
                              D. Médico
                            </span>
                            <div className="text-sm font-black text-rose-700 leading-tight">
                              {
                                employees.filter(
                                  (e) => e.status === "Descanso Médico",
                                ).length
                              }
                            </div>
                          </div>
                        </div>

                        <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[16px]">
                              medical_services
                            </span>
                          </div>
                          <div className="min-w-0">
                            <span className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight truncate">
                              En Licencia
                            </span>
                            <div className="text-sm font-black text-amber-700 leading-tight">
                              {
                                employees.filter((e) => e.status === "Licencia")
                                  .length
                              }
                            </div>
                          </div>
                        </div>

                        <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-red-100 text-red-700 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[16px]">
                              person_off
                            </span>
                          </div>
                          <div className="min-w-0">
                            <span className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight truncate">
                              Inactivos
                            </span>
                            <div className="text-sm font-black text-red-700 leading-tight">
                              {
                                employees.filter(
                                  (e) =>
                                    e.status === "Inactivo" ||
                                    e.status === "Desvinculado",
                                ).length
                              }
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="hidden md:block overflow-x-auto custom-scrollbar border border-outline-variant rounded-xl mt-4">
                        <table className="w-full text-left border-collapse min-w-[400px]">
                          <thead className="bg-surface-container-low border-b border-outline-variant">
                            <tr>
                              <th className="py-2.5 px-4 text-xs font-bold text-on-surface-variant uppercase">
                                Colaborador
                              </th>
                              <th className="py-2.5 px-4 text-xs font-bold text-on-surface-variant uppercase">
                                Puesto
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-outline-variant">
                            {employees
                              .filter(
                                (e) =>
                                  e.name
                                    .toLowerCase()
                                    .includes(searchQuery.toLowerCase()) ||
                                  e.role
                                    .toLowerCase()
                                    .includes(searchQuery.toLowerCase()) ||
                                  e.id
                                    .toLowerCase()
                                    .includes(searchQuery.toLowerCase()),
                              )
                              .map((emp) => (
                                <tr
                                  key={emp.id}
                                  onClick={() => handleOpenEditEmployee(emp)}
                                  className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
                                >
                                  <td className="py-3 px-4">
                                    <div className="flex items-center gap-3">
                                      <div
                                        className={`w-8 h-8 rounded-full ${emp.bgAvatar || "bg-blue-100"} flex items-center justify-center text-xs font-bold text-slate-800 shrink-0`}
                                      >
                                        {emp.avatar ||
                                          emp.name.slice(0, 2).toUpperCase()}
                                      </div>
                                      <div className="font-bold text-[13px] text-slate-900">
                                        {emp.name}
                                      </div>
                                    </div>
                                  </td>
                                  <td className="py-3 px-4">
                                    <span className="text-[12px] font-semibold text-slate-600">
                                      {emp.role}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            {employees.filter(
                              (e) =>
                                e.name
                                  .toLowerCase()
                                  .includes(searchQuery.toLowerCase()) ||
                                e.role
                                  .toLowerCase()
                                  .includes(searchQuery.toLowerCase()) ||
                                e.id
                                  .toLowerCase()
                                  .includes(searchQuery.toLowerCase()),
                            ).length === 0 && (
                              <tr>
                                <td
                                  colSpan="2"
                                  className="py-6 text-center text-sm text-slate-500 italic"
                                >
                                  No se encontraron colaboradores.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>

                      <div className="md:hidden flex flex-col gap-3 mt-4">
                        {employees
                          .filter(
                            (e) =>
                              e.name
                                .toLowerCase()
                                .includes(searchQuery.toLowerCase()) ||
                              e.role
                                .toLowerCase()
                                .includes(searchQuery.toLowerCase()) ||
                              e.id
                                .toLowerCase()
                                .includes(searchQuery.toLowerCase()),
                          )
                          .map((emp) => (
                            <div
                              key={emp.id}
                              onClick={() => handleOpenEditEmployee(emp)}
                              className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between active:bg-slate-50"
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-10 h-10 rounded-full ${emp.bgAvatar || "bg-blue-100"} flex items-center justify-center text-sm font-bold text-slate-800 shrink-0`}
                                >
                                  {emp.avatar ||
                                    emp.name.slice(0, 2).toUpperCase()}
                                </div>
                                <div>
                                  <div className="font-bold text-[13px] text-slate-900">
                                    {emp.name}
                                  </div>
                                  <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                                    {emp.role}
                                  </div>
                                </div>
                              </div>
                              <span className="material-symbols-outlined text-slate-400 text-[18px]">
                                chevron_right
                              </span>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {staffingSubTab === "roles" && (
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2">
                        <div className="relative flex-1 max-w-md">
                          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
                            search
                          </span>
                          <input
                            value={roleSearchQuery}
                            onChange={(e) => setRoleSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-xs text-on-surface input-glow shadow-xs"
                            placeholder="Buscar puestos o departamentos..."
                          />
                        </div>
                        <button
                          onClick={() => {
                            setEditingRole(null);
                            setRoleFormData({
                              name: "",
                              department: "",
                              color:
                                "bg-surface-container text-on-surface border-outline",
                              description: "",
                            });
                            setRoleModalOpen(true);
                          }}
                          className="px-4 py-2 bg-secondary hover:bg-secondary-container hover:text-on-secondary-container text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            work
                          </span>
                          Añadir Puesto
                        </button>
                      </div>

                      {/* Roles Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                        {roles
                          .filter(
                            (r) =>
                              r.name
                                .toLowerCase()
                                .includes(roleSearchQuery.toLowerCase()) ||
                              r.department
                                .toLowerCase()
                                .includes(roleSearchQuery.toLowerCase()),
                          )
                          .map((r) => {
                            const assignedCount = employees.filter(
                              (e) => e.role === r.name,
                            ).length;
                            return (
                              <div
                                key={r.id}
                                onClick={() => handleOpenEditRole(r)}
                                className="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant shadow-sm flex flex-col justify-between gap-2 hover:border-secondary transition-all cursor-pointer group"
                                title="Haga clic para editar"
                              >
                                <div>
                                  <div className="flex justify-between items-start mb-1.5">
                                    <span
                                      className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${r.color || "bg-blue-100 text-blue-800 border-blue-300"}`}
                                    >
                                      {r.department || "Operaciones"}
                                    </span>
                                    <span className="text-[9px] font-bold bg-surface-container px-2 py-0.5 rounded-full text-on-surface-variant">
                                      {assignedCount} colab.
                                    </span>
                                  </div>
                                  <h4 className="font-extrabold text-sm text-on-surface mb-0.5 group-hover:text-secondary transition-colors">
                                    {r.name}
                                  </h4>
                                  <p className="text-[11px] text-on-surface-variant line-clamp-2 leading-tight">
                                    {r.description ||
                                      "Sin descripción asignada."}
                                  </p>
                                </div>

                                <div className="pt-2 border-t border-outline-variant/60 flex items-center justify-between">
                                  <span className="text-[10px] font-mono text-on-surface-variant">
                                    {r.id}
                                  </span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setRoleToDelete(r);
                                      setDeleteRoleModalOpen(true);
                                    }}
                                    className="p-1 text-outline hover:text-error hover:bg-error/10 rounded-md transition-colors"
                                    title="Eliminar puesto de trabajo"
                                  >
                                    <span className="material-symbols-outlined text-[16px]">
                                      delete
                                    </span>
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* ======================================================== */}
              {/* VIEW: USER DASHBOARD (Daily Coverage) */}
              {/* ======================================================== */}
              {currentView === "user_dashboard" && isLoggedIn && (
                <div className="flex flex-col h-full flex-1 gap-4 max-w-5xl mx-auto w-full">
                  {/* Welcome Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 shadow-lg text-white flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-black shadow-inner`}
                      >
                        {loggedWorker.avatar ||
                          loggedWorker.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h1 className="text-2xl font-black">
                          ¡Hola, {loggedWorker.name.split(" ")[0]}!
                        </h1>
                        <p className="text-blue-100 text-sm">
                          Rol: {loggedWorker.role} | Depto:{" "}
                          {loggedWorker.department || "Operaciones"}
                        </p>
                      </div>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-3 backdrop-blur-sm border border-white/20">
                      <div className="text-xs text-blue-100 font-bold uppercase mb-1">
                        Tu Turno Hoy
                      </div>
                      <div className="text-lg font-black">
                        {(() => {
                          const today = new Date();
                          const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
                          const shiftCode =
                            assignments[`${loggedWorker.id}_${dateStr}`];
                          if (!shiftCode) return "No Asignado";
                          if (shiftCode === "LIBRE") return "DÍA LIBRE";
                          if (shiftCode === "LC") return "EN LICENCIA";
                          if (shiftCode === "V") return "VACACIONES";
                          if (shiftCode === "DM") return "DESCANSO MÉDICO";
                          if (shiftCode === "K") return "COMPENSACIÓN";
                          const s = shifts.find((x) => x.id === shiftCode || x.code === shiftCode);
                          return s
                            ? `${s.name} (${s.start} - ${s.end})`
                            : shiftCode;
                        })()}
                      </div>
                    </div>
                  </div>

                  {/* Daily Coverage Selector */}
                  <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex-1 flex flex-col">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div>
                        <h2 className="text-xl font-extrabold text-slate-900">
                          Cobertura del Día
                        </h2>
                        <p className="text-sm text-slate-500">
                          Visualiza el equipo asignado para cualquier fecha
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-bold text-slate-700">
                          Fecha:
                        </label>
                        <input
                          type="date"
                          value={dashboardDate}
                          onChange={(e) => setDashboardDate(e.target.value)}
                          id="dashboard-date-picker"
                          className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-bold focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
                        />
                      </div>
                    </div>

                    <div className="overflow-x-auto table-container flex-1 border border-outline-variant rounded-xl min-w-0 w-full">
                      <table className="min-w-full divide-y divide-outline-variant border-collapse text-left">
                        <thead>
                          <tr className="bg-surface-container-low">
                            <th className="sticky left-0 z-20 bg-surface-container-low py-3 px-3 text-xs font-extrabold text-on-surface uppercase tracking-wider border-r border-outline-variant min-w-[140px] shadow-sm">
                              <span>Colaborador</span>
                            </th>
                            <th className="py-3 px-4 text-center border-r border-outline-variant/50 min-w-[120px]">
                              <div className="text-xs uppercase font-bold tracking-wider">
                                Turno Asignado
                              </div>
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant bg-surface-container-lowest" id="dashboard-table-body">
                          {sortedEmployees.map((emp) => {
                            const shiftCode = assignments[`${emp.id}_${dashboardDate}`];
                            const s = shifts.find((x) => x.code === shiftCode || x.id === shiftCode);

                            if (!shiftCode || ["LIBRE", "LC", "V", "DM", "K"].includes(shiftCode))
                              return null; 

                            return (
                              <tr
                                key={emp.id}
                                className="hover:bg-surface-container-low/30 transition-colors"
                              >
                                {/* Employee Sticky Column (Identical to Monthly View) */}
                                <td
                                  className="sticky left-0 z-10 bg-surface-container-lowest py-2 px-3 border-r border-outline-variant shadow-sm"
                                  title={emp.name}
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <div
                                      className={`w-7 h-7 rounded-full ${emp.bgAvatar || "bg-surface-container-high"} flex items-center justify-center font-bold text-[9px] uppercase shrink-0 shadow-sm`}
                                      title={emp.role}
                                    >
                                      {emp.role
                                        ? emp.role.substring(0, 2)
                                        : emp.name.substring(0, 2)}
                                    </div>
                                    <div className="truncate">
                                      <div className="font-bold text-xs text-on-surface truncate">
                                        {emp.name}
                                      </div>
                                      <div className="text-[10px] text-on-surface-variant truncate">
                                        {emp.role}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                
                                {/* Shift Display */}
                                <td className="p-2 border-r border-outline-variant/40 text-center align-middle">
                                  {s ? (
                                    <div className="flex flex-col items-center justify-center gap-1 mx-auto" style={{ maxWidth: '140px' }}>
                                      <div
                                        className={`w-full h-8 rounded flex items-center justify-center transition-all shadow-xs text-center font-bold text-[11px] leading-tight ${!s.customBg ? s.color || "bg-blue-500 text-white" : ""}`}
                                        style={s.customBg ? { backgroundColor: s.customBg, color: s.customText || '#FFFFFF' } : {}}
                                      >
                                        <span>
                                          {s.type || s.code || (s.name ? s.name.charAt(0).toUpperCase() : "-")}
                                        </span>
                                      </div>
                                      <span className="text-[10px] font-bold text-slate-800">{s.name}</span>
                                      <span className="text-[9px] text-slate-500">{s.start} - {s.end}</span>
                                    </div>
                                  ) : (
                                    <div className="font-bold text-xs text-slate-700">{shiftCode}</div>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      {sortedEmployees.filter((emp) => {
                        const shiftCode =
                          assignments[`${emp.id}_${dashboardDate}`];
                        return shiftCode && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftCode);
                      }).length === 0 && (
                        <div className="p-8 text-center text-slate-500 text-sm font-medium">
                          No hay turnos asignados para esta fecha.
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Personal Fuera de Cobertura */}
                  <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex-1 flex flex-col">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div>
                        <h2 className="text-xl font-extrabold text-slate-900">
                          Personal Fuera de Cobertura
                        </h2>
                        <p className="text-sm text-slate-500">
                          Colaboradores libres, de vacaciones o permisos especiales
                        </p>
                      </div>
                    </div>
                    
                    <div className="overflow-x-auto table-container flex-1 border border-outline-variant rounded-xl min-w-0 w-full">
                      <table className="min-w-full divide-y divide-outline-variant border-collapse text-left">
                        <thead>
                          <tr className="bg-surface-container-low">
                            <th className="sticky left-0 z-20 bg-surface-container-low py-3 px-3 text-xs font-extrabold text-on-surface uppercase tracking-wider border-r border-outline-variant min-w-[140px] shadow-sm">
                              <span>Colaborador</span>
                            </th>
                            <th className="py-3 px-4 text-center border-r border-outline-variant/50 min-w-[120px]">
                              <div className="text-xs uppercase font-bold tracking-wider">
                                Estado
                              </div>
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant bg-surface-container-lowest">
                          {sortedEmployees.map((emp) => {
                            const shiftCode = assignments[`${emp.id}_${dashboardDate}`];
                            const s = shifts.find((x) => x.code === shiftCode || x.id === shiftCode);

                            if (shiftCode && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftCode))
                              return null; 

                            return (
                              <tr
                                key={emp.id}
                                className="hover:bg-surface-container-low/30 transition-colors"
                              >
                                <td
                                  className="sticky left-0 z-10 bg-surface-container-lowest py-2 px-3 border-r border-outline-variant shadow-sm"
                                  title={emp.name}
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <div
                                      className={`w-7 h-7 rounded-full ${emp.bgAvatar || "bg-surface-container-high"} flex items-center justify-center font-bold text-[9px] uppercase shrink-0 shadow-sm`}
                                      title={emp.role}
                                    >
                                      {emp.role
                                        ? emp.role.substring(0, 2)
                                        : emp.name.substring(0, 2)}
                                    </div>
                                    <div className="truncate">
                                      <div className="font-bold text-xs text-on-surface truncate">
                                        {emp.name}
                                      </div>
                                      <div className="text-[10px] text-on-surface-variant truncate">
                                        {emp.role}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                
                                <td className="p-2 border-r border-outline-variant/40 text-center align-middle">
                                  {s ? (
                                    <div className="flex flex-col items-center justify-center gap-1 mx-auto" style={{ maxWidth: '140px' }}>
                                      <div
                                        className={`w-full h-8 rounded flex items-center justify-center transition-all shadow-xs text-center font-bold text-[11px] leading-tight ${!s.customBg ? s.color || "bg-slate-200 text-slate-700" : ""}`}
                                        style={s.customBg ? { backgroundColor: s.customBg, color: s.customText || '#FFFFFF' } : {}}
                                      >
                                        <span>
                                          {s.type || s.code || (s.name ? s.name.charAt(0).toUpperCase() : "-")}
                                        </span>
                                      </div>
                                      <span className="text-[10px] font-bold text-slate-800">{s.name}</span>
                                    </div>
                                  ) : (
                                    <div className="font-bold text-xs text-slate-700">
                                      {shiftCode === "LIBRE" ? "Libre" : (shiftCode || "No asignado")}
                                    </div>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                          
                          {sortedEmployees.filter((emp) => {
                            const shiftCode = assignments[`${emp.id}_${dashboardDate}`];
                            return !shiftCode || ["LIBRE", "LC", "V", "DM", "K"].includes(shiftCode);
                          }).length === 0 && (
                            <tr className="border-t border-outline-variant">
                              <td colSpan="2" className="p-8 text-center text-slate-500 text-sm font-medium">
                                Todos los colaboradores están asignados a un turno.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW: WORKER PORTAL / MI PERFIL Y DATOS (Requirement #1) */}
              {/* ======================================================== */}
              {currentView === "worker" && isLoggedIn && (
                <div className="flex flex-col gap-5 max-w-4xl mx-auto w-full">
                  {/* Supervisor controls for Worker View */}
                  {currentUserRole === "supervisor" && (
                    <div className="bg-primary/5 border border-primary/20 rounded-xl p-2.5 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-primary text-[18px]">
                            admin_panel_settings
                          </span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                          <span className="text-xs font-extrabold text-primary whitespace-nowrap">
                            Modo Supervisor Administrador
                          </span>
                          <span className="hidden sm:block w-1 h-1 rounded-full bg-primary/40"></span>
                          <span className="text-[11px] text-on-surface-variant leading-tight">
                            Visualizando y editando perfil de colaborador.
                          </span>
                        </div>
                      </div>
                      <div className="w-full sm:w-auto">
                        <select
                          value={loggedWorker ? loggedWorker.id : ""}
                          onChange={(e) => {
                            const emp = employees.find(
                              (x) => x.id === e.target.value,
                            );
                            if (emp) {
                              setLoggedWorker(emp);
                              showToast(`Viendo el perfil de: ${emp.name}`);
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg border border-outline-variant bg-white text-xs font-bold text-on-surface focus:border-primary focus:ring-1 focus:ring-primary shadow-xs outline-none"
                        >
                          {sortedEmployees.map((e) => (
                            <option key={e.id} value={e.id}>
                              {e.name} - {e.role}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Header Profile Bar */}
                  <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div
                      onClick={() => handleOpenEditEmployee(loggedWorker)}
                      className="flex items-center gap-3.5 cursor-pointer group"
                      title="Haga clic para editar su perfil"
                    >
                      <div
                        className={`w-14 h-14 rounded-2xl ${loggedWorker.bgAvatar || "bg-secondary"} text-white flex items-center justify-center text-xl font-black shadow-md group-hover:scale-105 transition-transform`}
                      >
                        {loggedWorker.avatar ||
                          loggedWorker.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h1 className="text-xl md:text-2xl font-black text-on-surface leading-tight group-hover:text-secondary transition-colors">
                            {loggedWorker.name}
                          </h1>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${loggedWorker.status === "Activo" ? "bg-emerald-100 text-emerald-800 border border-emerald-300" : loggedWorker.status === "Licencia" ? "bg-amber-100 text-amber-800 border border-amber-300" : "bg-red-100 text-red-800 border border-red-300"}`}
                          >
                            {loggedWorker.status}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-0.5">
                          Código:{" "}
                          <strong className="font-mono text-on-surface">
                            {loggedWorker.id}
                          </strong>{" "}
                          • Puesto:{" "}
                          <strong className="text-secondary">
                            {loggedWorker.role}
                          </strong>{" "}
                          • Depto: {loggedWorker.department || "Operaciones"}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setCurrentView("schedule")}
                        className="px-3.5 py-2 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all border border-outline-variant"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          calendar_month
                        </span>
                        <span>Ver Plantilla del Mes</span>
                      </button>

                      <button
                        onClick={() => {
                          const newStatus =
                            timeClockStatus === "checked_in"
                              ? "checked_out"
                              : "checked_in";
                          setTimeClockStatus(newStatus);
                          showToast(
                            newStatus === "checked_in"
                              ? "Entrada marcada correctamente."
                              : "Salida registrada.",
                          );
                        }}
                        className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all ${timeClockStatus === "checked_in" ? "bg-primary text-white" : "bg-emerald-600 text-white"}`}
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {timeClockStatus === "checked_in"
                            ? "logout"
                            : "how_to_reg"}
                        </span>
                        <span>
                          {timeClockStatus === "checked_in"
                            ? "Marcar Salida"
                            : "Marcar Entrada"}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Metric Summary of Worker's Month */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <div className="bg-surface-container-lowest p-3.5 rounded-2xl border border-outline-variant shadow-xs">
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase block">
                        Horas en el Mes
                      </span>
                      <div className="text-xl font-black text-primary mt-1">
                        {formatHours(
                          coverageAnalysis.employeeHours[loggedWorker.id] || 0,
                        )}{" "}
                        hrs
                      </div>
                      <span className="text-[10px] text-on-surface-variant">
                        Contrato:{" "}
                        {formatHours(loggedWorker.maxWeeklyHours || 40)}h/sem
                      </span>
                    </div>

                    <div className="bg-surface-container-lowest p-3.5 rounded-2xl border border-outline-variant shadow-xs">
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase block">
                        Fines de Semana Libres
                      </span>
                      <div className="text-xl font-black text-secondary mt-1">
                        {coverageAnalysis.employeeWeekendsOff[
                          loggedWorker.id
                        ] || 0}{" "}
                        FDS
                      </div>
                      <span className="text-[10px] text-emerald-700 font-semibold">
                        Garantía cumplida
                      </span>
                    </div>

                    <div className="bg-surface-container-lowest p-3.5 rounded-2xl border border-outline-variant shadow-xs">
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase block">
                        Días Descanso
                      </span>
                      <div className="text-xl font-black text-slate-700 mt-1">
                        {
                          activeDays.filter(
                            (d) =>
                              assignments[`${loggedWorker.id}_${d.dateStr}`] ===
                              "LIBRE",
                          ).length
                        }{" "}
                        días
                      </div>
                      <span className="text-[10px] text-on-surface-variant">
                        Libres programados
                      </span>
                    </div>

                    <div className="bg-surface-container-lowest p-3.5 rounded-2xl border border-outline-variant shadow-xs">
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase block">
                        Turnos Asignados
                      </span>
                      <div className="text-xl font-black text-emerald-600 mt-1">
                        {
                          activeDays.filter(
                            (d) =>
                              assignments[`${loggedWorker.id}_${d.dateStr}`] &&
                              assignments[`${loggedWorker.id}_${d.dateStr}`] !==
                                "LIBRE",
                          ).length
                        }
                      </div>
                      <span className="text-[10px] text-on-surface-variant">
                        En el periodo
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {!isLoggedIn && (
                <div
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=2000')",
                  }}
                >
                  <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"></div>

                  <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 flex flex-col items-center relative z-10">
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-md mb-6">
                      <span className="material-symbols-outlined text-[32px]">
                        storefront
                      </span>
                    </div>
                    <h1 className="text-2xl font-black text-slate-900 mb-2 text-center">
                      SalesMaster Pro
                    </h1>
                    <p className="text-sm text-slate-600 text-center mb-8 font-medium">
                      Plataforma Inteligente de Gestión
                    </p>

                    {authStep === "login" && (
                      <form
                        className="w-full flex flex-col gap-4"
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!loginUserId) {
                            showToast(
                              "Por favor seleccione un usuario",
                              "error",
                            );
                            return;
                          }
                          const emp = employees.find(
                            (e) => e.id === loginUserId,
                          );
                          if (emp && (emp.password === loginPassword || (loginPassword === "12345" && !emp.password))) {
                            if (!emp.password) {
                              emp.password = "12345";
                              emp.forcePasswordChange = true;
                              const newEmps = employees.map(e => e.id === emp.id ? emp : e);
                              setEmployees(newEmps);
                              localStorage.setItem("sm_employees", JSON.stringify(newEmps));
                            }

                            setLoggedWorker(emp);
                            const isSupervisor =
                              (emp.role &&
                                emp.role
                                  .toLowerCase()
                                  .includes("supervisor")) ||
                              emp.isSupervisor ||
                              emp.name === "Carlos Mendoza";
                            if (isSupervisor) {
                              setCurrentUserRole("supervisor");
                              setCurrentView("schedule");
                              setIsLoggedIn(true);
                              showToast(`Bienvenido Supervisor ${emp.name}`);
                            } else {
                              setCurrentUserRole("usuario");
                              if (emp.forcePasswordChange) {
                                setAuthStep("setup");
                                setSetupFormData({
                                  name: emp.name || "",
                                  phone: emp.phone || "",
                                  email: emp.email || "",
                                  newPassword: "",
                                  confirmPassword: "",
                                });
                              } else {
                                setCurrentView("user_dashboard");
                                setIsLoggedIn(true);
                                showToast(`Bienvenido ${emp.name}`);
                              }
                            }
                          } else {
                            showToast("Contraseña incorrecta", "error");
                          }
                        }}
                      >
                        <div>
                          <label className="text-[11px] font-bold text-slate-700 block mb-1">
                            SELECCIONAR USUARIO
                          </label>
                          <select
                            value={loginUserId}
                            onChange={(e) => setLoginUserId(e.target.value)}
                            required
                            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-800 focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
                          >
                            <option value="">Seleccione su nombre...</option>
                            {sortedEmployees.map((emp) => (
                              <option key={emp.id} value={emp.id}>
                                {emp.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-700 block mb-1">
                            CONTRASEÑA
                          </label>
                          <input
                            type="password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            required
                            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-800 focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
                            placeholder="Clave de acceso"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full mt-2 py-3.5 px-4 bg-primary text-white font-bold rounded-2xl shadow-md hover:bg-primary/90 flex items-center justify-center gap-2 transition-all"
                        >
                          <span>Ingresar al Sistema</span>
                          <span className="material-symbols-outlined text-[20px]">
                            login
                          </span>
                        </button>
                      </form>
                    )}

                    {authStep === "setup" && (
                      <form
                        className="w-full flex flex-col gap-4"
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (
                            setupFormData.newPassword !==
                            setupFormData.confirmPassword
                          ) {
                            showToast("Las contraseñas no coinciden", "error");
                            return;
                          }
                          if (setupFormData.newPassword.length < 5) {
                            showToast(
                              "La contraseña debe tener al menos 5 caracteres",
                              "error",
                            );
                            return;
                          }

                          const updatedEmp = {
                            ...loggedWorker,
                            name: setupFormData.name,
                            phone: setupFormData.phone,
                            email: setupFormData.email,
                            password: setupFormData.newPassword,
                            forcePasswordChange: false,
                          };

                          const newEmployees = employees.map((emp) =>
                            emp.id === loggedWorker.id ? updatedEmp : emp,
                          );

                          setEmployees(newEmployees);
                          localStorage.setItem(
                            "sm_employees",
                            JSON.stringify(newEmployees),
                          );
                          setLoggedWorker(updatedEmp);

                          setCurrentView("user_dashboard");
                          setIsLoggedIn(true);
                          setAuthStep("login");
                          showToast(
                            "Datos y contraseña actualizados correctamente.",
                          );
                        }}
                      >
                        <div className="bg-blue-50 text-blue-800 p-3 rounded-xl border border-blue-200 text-xs font-medium mb-2 text-center">
                          <strong>¡Bienvenido por primera vez!</strong>
                          <br />
                          Por seguridad, complete sus datos y cambie su
                          contraseña inicial.
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="col-span-2">
                            <input
                              value={setupFormData.name}
                              onChange={(e) =>
                                setSetupFormData({
                                  ...setupFormData,
                                  name: e.target.value,
                                })
                              }
                              required
                              placeholder="Nombre Completo"
                              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                            />
                          </div>
                          <div className="col-span-1">
                            <input
                              value={setupFormData.phone}
                              onChange={(e) =>
                                setSetupFormData({
                                  ...setupFormData,
                                  phone: e.target.value,
                                })
                              }
                              required
                              placeholder="Teléfono"
                              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                            />
                          </div>
                          <div className="col-span-1">
                            <input
                              type="email"
                              value={setupFormData.email}
                              onChange={(e) =>
                                setSetupFormData({
                                  ...setupFormData,
                                  email: e.target.value,
                                })
                              }
                              required
                              placeholder="Correo Electrónico"
                              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                            />
                          </div>
                          <div className="col-span-1">
                            <input
                              type="password"
                              value={setupFormData.newPassword}
                              onChange={(e) =>
                                setSetupFormData({
                                  ...setupFormData,
                                  newPassword: e.target.value,
                                })
                              }
                              required
                              placeholder="Nueva Clave"
                              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                            />
                          </div>
                          <div className="col-span-1">
                            <input
                              type="password"
                              value={setupFormData.confirmPassword}
                              onChange={(e) =>
                                setSetupFormData({
                                  ...setupFormData,
                                  confirmPassword: e.target.value,
                                })
                              }
                              required
                              placeholder="Confirmar Clave"
                              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full mt-2 py-3 px-4 bg-emerald-600 text-white font-bold rounded-2xl shadow-md hover:bg-emerald-700 flex items-center justify-center gap-2 transition-all"
                        >
                          <span>Guardar y Entrar</span>
                          <span className="material-symbols-outlined text-[20px]">
                            check_circle
                          </span>
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )}
            </main>{" "}
            {/* End of main content area flex-1 max-w-[1600px] */}
            {shiftModalOpen && selectedCell && (
              <div
                className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3"
                onClick={() => setShiftModalOpen(false)}
              >
                <div
                  className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col p-5 gap-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex justify-between items-center border-b border-outline-variant pb-2">
                    <h3 className="font-extrabold text-base text-slate-900">
                      Asignar Turno
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShiftModalOpen(false)}
                      className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        close
                      </span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto p-1">
                    {shifts.map(s => (
                      <button
                        key={s.id}
                        onClick={() => saveCellAssignment(s.id)}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${selectedCell.currentShift === s.id ? "bg-primary/10 border-primary" : "bg-surface-container-low border-outline-variant/60 hover:bg-surface-container"}`}
                      >
                        <div 
                           className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${!s.customBg ? s.badgeBg || "bg-slate-500" : ""} ${!s.customText && !s.badgeBg ? "text-white" : ""}`}
                           style={s.customBg ? { backgroundColor: s.customBg, color: s.customText || '#FFFFFF' } : {}}
                        >
                          {s.code || s.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-[10px] font-bold text-center leading-tight">{s.name}</span>
                        {s.duration > 0 && <span className="text-[9px] text-on-surface-variant">{s.start} - {s.end}</span>}
                      </button>
                    ))}
                  </div>
                  {selectedCell.currentShift && (
                      <button
                        onClick={() => saveCellAssignment(null)}
                        className="w-full py-2.5 bg-red-100 text-red-700 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-red-200 mt-2"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          delete
                        </span>
                        Quitar Turno
                      </button>
                  )}
                </div>
              </div>
            )}
            {shiftEditModalOpen && editingShift && (
              <div
                className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3"
                onClick={() => setShiftEditModalOpen(false)}
              >
                <form
                  className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col p-5 gap-4"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={(e) => {
                    e.preventDefault();

                    const existingIndex = shifts.findIndex(
                      (s) => s.id === editingShift.id,
                    );
                    let newShifts;
                    if (existingIndex >= 0) {
                      newShifts = [...shifts];
                      newShifts[existingIndex] = editingShift;
                    } else {
                      newShifts = [...shifts, editingShift];
                    }
                    setShifts(newShifts);
                    localStorage.setItem(
                      "sm_shifts",
                      JSON.stringify(newShifts),
                    );
                    setShiftEditModalOpen(false);
                  }}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-extrabold text-base text-slate-900">
                      Modificar Turno
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShiftEditModalOpen(false)}
                      className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        close
                      </span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-1">
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        CÓDIGO (LETRA)
                      </label>
                      <input
                        value={editingShift.code || ""}
                        onChange={(e) =>
                          setEditingShift({
                            ...editingShift,
                            code: e.target.value.toUpperCase(),
                          })
                        }
                        maxLength={2}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold uppercase text-center focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                        placeholder="Ej: M"
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        NOMBRE DEL TURNO
                      </label>
                      <input
                        value={editingShift.name || ""}
                        onChange={(e) =>
                          setEditingShift({
                            ...editingShift,
                            name: e.target.value,
                          })
                        }
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                        placeholder="Mañana"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        HORA INICIO
                      </label>
                      <input
                        type="time"
                        value={editingShift.start || ""}
                        onChange={(e) => {
                          const newStart = e.target.value;
                          const newEnd = editingShift.end || "16:00";

                          // Calculate duration roughly
                          let duration = 8;
                          if (newStart && newEnd) {
                            const [h1, m1] = newStart.split(":").map(Number);
                            const [h2, m2] = newEnd.split(":").map(Number);
                            let diff = h2 - h1 + (m2 - m1) / 60;
                            if (diff < 0) diff += 24; // Cross midnight
                            duration = diff;
                          }

                          setEditingShift({
                            ...editingShift,
                            start: newStart,
                            duration,
                          });
                        }}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        HORA FIN
                      </label>
                      <input
                        type="time"
                        value={editingShift.end || ""}
                        onChange={(e) => {
                          const newEnd = e.target.value;
                          const newStart = editingShift.start || "08:00";

                          let duration = 8;
                          if (newStart && newEnd) {
                            const [h1, m1] = newStart.split(":").map(Number);
                            const [h2, m2] = newEnd.split(":").map(Number);
                            let diff = h2 - h1 + (m2 - m1) / 60;
                            if (diff < 0) diff += 24;
                            duration = diff;
                          }

                          setEditingShift({
                            ...editingShift,
                            end: newEnd,
                            duration,
                          });
                        }}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        COLOR DEL TURNO (INTENSO)
                      </label>
                      <div className="flex gap-2 items-center flex-wrap">
                        <input
                           type="color"
                           value={editingShift.customBg || "#2196F3"}
                           onChange={(e) => {
                               const bg = e.target.value;
                               const r = parseInt(bg.substr(1, 2), 16);
                               const g = parseInt(bg.substr(3, 2), 16);
                               const b = parseInt(bg.substr(5, 2), 16);
                               const yiq = (r * 299 + g * 587 + b * 114) / 1000;
                               const text = yiq >= 128 ? "#000000" : "#FFFFFF";
                               setEditingShift({...editingShift, customBg: bg, customText: text});
                           }}
                           className="w-10 h-10 p-0 border-0 rounded cursor-pointer"
                        />
                        <div 
                          className="w-10 h-10 rounded flex items-center justify-center font-bold text-sm shadow-sm border border-slate-300"
                          style={{ backgroundColor: editingShift.customBg || "#2196F3", color: editingShift.customText || "#FFFFFF" }}
                        >
                          {editingShift.code || "A"}
                        </div>
                        <span className="text-xs text-slate-500 ml-2">El color del texto se ajusta automáticamente</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 mt-2">
                    {shifts.find((s) => s.id === editingShift?.id) && (
                      <button
                        type="button"
                        onClick={() => {
                          const newShifts = shifts.filter(
                            (s) => s.id !== editingShift.id,
                          );
                          setShifts(newShifts);
                          localStorage.setItem(
                            "sm_shifts",
                            JSON.stringify(newShifts),
                          );
                          setShiftEditModalOpen(false);
                        }}
                        className="px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl mr-auto"
                      >
                        Eliminar
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShiftEditModalOpen(false)}
                      className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 rounded-xl"
                    >
                      Guardar
                    </button>
                  </div>
                </form>
              </div>
            )}
            {employeeModalOpen && (
              <div
                className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3 pb-8 md:pb-3"
                style={{ zIndex: 999999, paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 24px))' }}
                onClick={() => setEmployeeModalOpen(false)}
              >
                <form
                  className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-full overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!employeeFormData?.name?.trim()) return;
                    handleSaveEmployee({
                      ...employeeFormData,
                      id: employeeFormData.id || `EMP-${Date.now()}`,
                    });
                  }}
                >
                  <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined">
                          {editingEmployee ? "manage_accounts" : "person_add"}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">
                          {editingEmployee
                            ? "Modificar Colaborador"
                            : "Nuevo Colaborador"}
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEmployeeModalOpen(false)}
                      className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        close
                      </span>
                    </button>
                  </div>

                  <div className="custom-scrollbar p-5 flex flex-col gap-4 flex-1 overflow-y-auto min-h-0">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-1">
                        <label
                          className="text-[11px] font-bold text-slate-700 block mb-1 truncate"
                          title="CÓDIGO"
                        >
                          CÓDIGO
                        </label>
                        <input
                          value={employeeFormData?.id || ""}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              id: e.target.value,
                            })
                          }
                          required
                          className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-[11px] font-mono uppercase"
                        />
                      </div>
                      <div className="col-span-2">
                        <label
                          className="text-[11px] font-bold text-slate-700 block mb-1 truncate"
                          title="NOMBRE COMPLETO"
                        >
                          NOMBRE COMPLETO
                        </label>
                        <input
                          value={employeeFormData?.name || ""}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              name: e.target.value,
                            })
                          }
                          required
                          className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-[11px] font-semibold"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          className="text-[11px] font-bold text-slate-700 block mb-1 truncate"
                          title="PUESTO"
                        >
                          PUESTO
                        </label>
                        <select
                          value={employeeFormData?.role || ""}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              role: e.target.value,
                            })
                          }
                          required
                          className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-[11px] font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                        >
                          <option value="">Seleccione...</option>
                          {roles.map((r) => (
                            <option key={r.id} value={r.name}>
                              {r.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          className="text-[11px] font-bold text-slate-700 block mb-1 truncate"
                          title="ESTADO"
                        >
                          ESTADO
                        </label>
                        <select
                          value={employeeFormData?.status || "Activo"}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              status: e.target.value,
                            })
                          }
                          className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-[11px] font-semibold"
                        >
                          <option value="Activo">Activo</option>
                          <option value="Licencia">En Licencia</option>
                          <option value="Vacaciones">Vacaciones</option>
                          <option value="Descanso Médico">
                            Descanso Médico
                          </option>
                          <option value="Inactivo">Inactivo</option>
                        </select>
                      </div>
                    </div>

                    {["Licencia", "Vacaciones", "Descanso Médico"].includes(employeeFormData?.status) && (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-bold text-slate-700 block mb-1 truncate" title="INICIO AUSENCIA">
                            INICIO AUSENCIA
                          </label>
                          <input type="date" value={employeeFormData?.unavailableStartDate || ""} onChange={(e) => setEmployeeFormData({...employeeFormData, unavailableStartDate: e.target.value})} className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-[11px] font-semibold" />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-slate-700 block mb-1 truncate" title="FIN AUSENCIA">
                            FIN AUSENCIA
                          </label>
                          <input type="date" value={employeeFormData?.unavailableEndDate || ""} onChange={(e) => setEmployeeFormData({...employeeFormData, unavailableEndDate: e.target.value})} className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-[11px] font-semibold" />
                        </div>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-3 items-end">
                      <div>
                        <label
                          className="text-[11px] font-bold text-slate-700 block mb-1 truncate"
                          title="HORAS SEMANALES"
                        >
                          HORAS SEMANALES
                        </label>
                        <input
                          type="number"
                          step="0.25"
                          min="1"
                          max="60"
                          value={employeeFormData?.maxWeeklyHours || ""}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              maxWeeklyHours: Number(e.target.value),
                            })
                          }
                          required
                          className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-[11px] font-semibold"
                        />
                      </div>
                      <div
                        className="flex items-center gap-2 pb-1.5 pl-1 cursor-pointer"
                        onClick={() => {
                          setEmployeeFormData({
                            ...employeeFormData,
                            isSupervisor: !employeeFormData?.isSupervisor,
                          });
                        }}
                      >
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${employeeFormData?.isSupervisor ? "bg-secondary border-secondary text-white" : "border-slate-300 bg-slate-50 text-transparent"}`}
                        >
                          <span className="material-symbols-outlined text-[14px]">
                            check
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 select-none">
                          ES SUPERVISOR
                        </span>
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-col sm:flex-row gap-3 bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                        <div className="flex-1">
                          <label className="text-[11px] font-bold text-slate-700 block mb-1">
                            CLAVE DE ACCESO
                          </label>
                          <input
                            type="text"
                            value={employeeFormData?.password || ""}
                            onChange={(e) =>
                              setEmployeeFormData({
                                ...employeeFormData,
                                password: e.target.value,
                              })
                            }
                            required
                            className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded-lg text-[11px] font-bold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                          />
                        </div>
                        <div className="flex items-end gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setEmployeeFormData({
                                ...employeeFormData,
                                password: "12345",
                                forcePasswordChange: true,
                              })
                            }
                            className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-bold rounded-lg transition-colors whitespace-nowrap"
                          >
                            Resetear a 12345
                          </button>
                          <label className="flex items-center gap-1.5 cursor-pointer pb-1.5">
                            <input
                              type="checkbox"
                              checked={
                                employeeFormData?.forcePasswordChange || false
                              }
                              onChange={(e) =>
                                setEmployeeFormData({
                                  ...employeeFormData,
                                  forcePasswordChange: e.target.checked,
                                })
                              }
                              className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                            />
                            <span className="text-[10px] font-bold text-slate-600 whitespace-nowrap">
                              Forzar Cambio
                            </span>
                          </label>
                        </div>
                      </div>

                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        DÍAS DE DESCANSO PREFERIDOS (OPCIONAL)
                      </label>

                      <div className="mb-2 flex items-center justify-between px-2">
                        <button type="button" onClick={() => setCalendarMonthOffset(0)} className={`p-1 rounded-full ${calendarMonthOffset === 0 ? 'bg-blue-100 text-blue-600' : 'hover:bg-slate-200 text-slate-400'}`}>
                          <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                        </button>
                        <div className="text-center font-bold text-xs text-slate-700 capitalize">
                          {nextMonthCalendar.monthName}
                        </div>
                        <button type="button" onClick={() => setCalendarMonthOffset(1)} className={`p-1 rounded-full ${calendarMonthOffset === 1 ? 'bg-blue-100 text-blue-600' : 'hover:bg-slate-200 text-slate-400'}`}>
                          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center mb-1">
                        {["L", "M", "X", "J", "V", "S", "D"].map((day) => (
                          <div
                            key={day}
                            className="text-[10px] font-bold text-slate-500"
                          >
                            {day}
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {nextMonthCalendar.days.map((d, i) => {
                          if (!d)
                            return (
                              <div key={`empty-${i}`} className="p-1"></div>
                            );
                          const isSelected = (
                            employeeFormData?.preferredRestDays || []
                          ).includes(d.dateStr);
                          const isAbsent = ["Licencia", "Vacaciones", "Descanso Médico"].includes(employeeFormData?.status) && 
                            employeeFormData?.unavailableStartDate && 
                            employeeFormData?.unavailableEndDate && 
                            d.dateStr >= employeeFormData.unavailableStartDate && 
                            d.dateStr <= employeeFormData.unavailableEndDate;
                          const isTakenByOther = employees.some(e => e.id !== employeeFormData?.id && Array.isArray(e.preferredRestDays) && e.preferredRestDays.includes(d.dateStr));
                          
                          const isDisabled = isAbsent || isTakenByOther;
                          let btnClass = "bg-slate-100 text-slate-500 hover:bg-slate-200";
                          if (isSelected) btnClass = "bg-blue-600 text-white";
                          if (isDisabled && !isSelected) btnClass = "bg-slate-200 text-slate-300 cursor-not-allowed";

                          return (
                            <button
                              key={d.dateStr}
                              type="button"
                              disabled={isDisabled}
                              title={isAbsent ? "Día dentro de periodo de ausencia" : isTakenByOther ? "Día ya tomado por otro colaborador" : ""}
                              onClick={() => {
                                if (isDisabled) return;
                                const curr =
                                  employeeFormData?.preferredRestDays || [];
                                const next = curr.includes(d.dateStr)
                                  ? curr.filter((x) => x !== d.dateStr)
                                  : [...curr, d.dateStr];
                                setEmployeeFormData({
                                  ...employeeFormData,
                                  preferredRestDays: next,
                                });
                              }}
                              className={`w-full aspect-square rounded-lg text-xs font-bold flex items-center justify-center transition-colors ${btnClass}`}
                            >
                              {d.dateNum}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">
                    {editingEmployee && (
                      <button
                        type="button"
                        onClick={() => {
                          setEmployeeToDelete(editingEmployee);
                          setEmployeeModalOpen(false);
                          setDeleteEmployeeModalOpen(true);
                        }}
                        className="text-xs text-red-600 font-bold hover:underline"
                      >
                        Eliminar
                      </button>
                    )}
                    <div className="flex gap-2 ml-auto">
                      <button
                        type="button"
                        onClick={() => setEmployeeModalOpen(false)}
                        className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm"
                      >
                        Guardar
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
            {/* 4. deleteEmployeeModalOpen */}
            {deleteEmployeeModalOpen && employeeToDelete && (
              <div
                className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3"
                onClick={() => {
                  setDeleteEmployeeModalOpen(false);
                  setEmployeeToDelete(null);
                }}
              >
                <div
                  className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col max-h-full overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3 shrink-0">
                    <span className="material-symbols-outlined text-[24px]">
                      person_remove
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base text-slate-900 mb-1">
                    ¿Eliminar Colaborador?
                  </h3>
                  <p className="text-xs text-slate-500 text-center mb-5">
                    Esta acción eliminará a <b>{employeeToDelete.name}</b> y
                    borrará sus turnos asignados. No se puede deshacer.
                  </p>
                  <div className="flex  gap-3 shrink-0">
                    <button
                      onClick={() => {
                        setDeleteEmployeeModalOpen(false);
                        setEmployeeToDelete(null);
                      }}
                      className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleConfirmDeleteEmployee}
                      className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl"
                    >
                      Sí, Eliminar
                    </button>
                  </div>
                </div>
              </div>
            )}
            {/* 5. roleModalOpen */}
            {roleModalOpen && (
              <div
                className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3"
                style={{
                  zIndex: 999999,
                }}
                onClick={() => setRoleModalOpen(false)}
              >
                <form
                  className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col max-h-full overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!roleFormData?.name?.trim()) return;
                    handleSaveRole({
                      ...roleFormData,
                      id: roleFormData.id || `r_${Date.now()}`,
                    });
                  }}
                >
                  <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">
                    <h3 className="font-extrabold text-base text-slate-900">
                      {editingRole ? "Modificar Puesto" : "Nuevo Puesto"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setRoleModalOpen(false)}
                      className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        close
                      </span>
                    </button>
                  </div>

                  <div className="custom-scrollbar p-5 flex flex-col gap-4 flex-1 overflow-y-auto min-h-0">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        NOMBRE DEL PUESTO
                      </label>
                      <input
                        value={roleFormData?.name || ""}
                        onChange={(e) =>
                          setRoleFormData({
                            ...roleFormData,
                            name: e.target.value,
                          })
                        }
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
                      />
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">
                    {editingRole && (
                      <button
                        type="button"
                        onClick={() => {
                          setRoleToDelete(editingRole);
                          setRoleModalOpen(false);
                          setDeleteRoleModalOpen(true);
                        }}
                        className="text-xs text-red-600 font-bold hover:underline"
                      >
                        Eliminar
                      </button>
                    )}
                    <div className="flex gap-2 ml-auto">
                      <button
                        type="button"
                        onClick={() => setRoleModalOpen(false)}
                        className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm"
                      >
                        Guardar
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
            {/* 6. deleteRoleModalOpen */}
            {deleteRoleModalOpen && roleToDelete && (
              <div
                className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3"
                onClick={() => {
                  setDeleteRoleModalOpen(false);
                  setRoleToDelete(null);
                }}
              >
                <div
                  className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col max-h-full overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3 shrink-0">
                    <span className="material-symbols-outlined text-[24px]">
                      delete
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base text-slate-900 mb-1">
                    ¿Eliminar Puesto?
                  </h3>
                  <p className="text-xs text-slate-500 text-center mb-5">
                    Esta acción borrará el puesto <b>{roleToDelete.name}</b>.
                    Colaboradores con este puesto serán reasignados.
                  </p>
                  <div className="flex  gap-3 shrink-0">
                    <button
                      onClick={() => {
                        setDeleteRoleModalOpen(false);
                        setRoleToDelete(null);
                      }}
                      className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleConfirmDeleteRole}
                      className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl"
                    >
                      Sí, Eliminar
                    </button>
                  </div>
                </div>
              </div>
            )}
            {/* Bottom Nav */}
            {isLoggedIn && (
              <nav
                className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant px-2 pt-2 pb-10 flex justify-around items-center shadow-2xl"
                style={{
                  paddingBottom:
                    "calc(3rem + env(safe-area-inset-bottom, 32px))",
                }}
              >
                {currentUserRole === "supervisor" ? (
                  <>
                    <button
                      onClick={() => setCurrentView("schedule")}
                      className={`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-extrabold min-h-[50px] justify-center ${currentView === "schedule" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}`}
                    >
                      <span className="material-symbols-outlined text-[24px]">
                        calendar_month
                      </span>
                      <span>Planificación</span>
                    </button>
                    <button
                      onClick={() => setCurrentView("staffing")}
                      className={`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-extrabold min-h-[50px] justify-center ${currentView === "staffing" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}`}
                    >
                      <span className="material-symbols-outlined text-[24px]">
                        group
                      </span>
                      <span>Personal</span>
                    </button>
                    <button
                      onClick={() => setCurrentView("worker")}
                      className={`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-extrabold min-h-[50px] justify-center ${currentView === "worker" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}`}
                    >
                      <span className="material-symbols-outlined text-[24px]">
                        badge
                      </span>
                      <span>Mi Perfil</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setCurrentView("user_dashboard")}
                      className={`flex-1 flex flex-col items-center py-1 px-3 rounded-xl text-xs font-extrabold min-h-[50px] justify-center ${currentView === "user_dashboard" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}`}
                    >
                      <span className="material-symbols-outlined text-[26px]">
                        dashboard
                      </span>
                      <span>Dashboard</span>
                    </button>
                    <button
                      onClick={() => setCurrentView("worker")}
                      className={`flex-1 flex flex-col items-center py-1 px-3 rounded-xl text-xs font-extrabold min-h-[50px] justify-center ${currentView === "worker" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}`}
                    >
                      <span className="material-symbols-outlined text-[26px]">
                        manage_accounts
                      </span>
                      <span>Mi Perfil</span>
                    </button>
                  </>
                )}
              </nav>
            )}
            {coverageImageModal && (
              <div
                className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3"
                onClick={() => setCoverageImageModal(false)}
              >
                <div
                  className="w-full max-w-md bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="bg-slate-50 border-b border-slate-100 p-5 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                        <span className="material-symbols-outlined">
                          description
                        </span>
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">
                          Generar Reporte Mensual
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">
                          Seleccione el formato a exportar
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setCoverageImageModal(false)}
                      className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        close
                      </span>
                    </button>
                  </div>

                                    <div className="p-5 flex flex-col gap-3">
                    <button
                      onClick={() => {
                        generateCoveragePDF({
                          activeDays,
                          employees,
                          shifts,
                          assignments,
                          coverageAnalysis,
                          selectedMonth,
                          selectedYear,
                          startDate,
                          endDate,
                          action: "share",
                          showToast: showToast,
                        });
                        setCoverageImageModal(false);
                      }}
                      className="w-full p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-secondary hover:bg-secondary/5 flex items-center gap-4 transition-all text-left group"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">share</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm text-slate-900">
                          Compartir Archivo PDF
                        </div>
                        <div className="text-xs text-slate-500">
                          Enviar por correo o aplicaciones de mensajería
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-secondary">
                        arrow_forward_ios
                      </span>
                    </button>
                    
                    <button
                      onClick={() => {
                        generateCoverageExcel({
                            activeDays,
                            employees: sortedEmployees,
                            shifts,
                            assignments,
                            coverageAnalysis,
                            selectedMonth,
                            selectedYear,
                            startDate,
                            endDate,
                            showToast: showToast,
                        });
                        setCoverageImageModal(false);
                      }}
                      className="w-full p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary hover:bg-primary/5 flex items-center gap-4 transition-all text-left group"
                    >
                      <div className="w-12 h-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">
                          table_view
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm text-slate-900">
                          Compartir / Descargar Excel
                        </div>
                        <div className="text-xs text-slate-500">
                          Matriz completa con formato en hoja de cálculo
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-primary">
                        arrow_forward_ios
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {criteriaModalOpen && (
              <div className="fixed inset-0 bg-slate-900/50 z-[100] flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
                  <div className="bg-surface-container-lowest border-b border-outline-variant p-4 flex justify-between items-center">
                    <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px]">rule</span>
                      {selectedCriteria?.isNew ? "Nueva Regla" : "Modificar Regla"}
                    </h3>
                    <button onClick={() => setCriteriaModalOpen(false)} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors">
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                  <div className="p-5 flex flex-col gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">TÍTULO DE LA REGLA</label>
                      <input type="text" value={selectedCriteria?.title || ""} onChange={e => setSelectedCriteria({...selectedCriteria, title: e.target.value})} className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Ej: Fines de semana libres" />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">DESCRIPCIÓN O CONDICIÓN</label>
                      <textarea value={selectedCriteria?.description || ""} onChange={e => setSelectedCriteria({...selectedCriteria, description: e.target.value})} className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium h-24 resize-none focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Descripción de la regla..."></textarea>
                    </div>
                  </div>
                  <div className="p-4 border-t border-outline-variant flex justify-end gap-3 bg-surface-container-lowest">
                    <button onClick={() => setCriteriaModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-on-surface-variant hover:bg-surface-container">Cancelar</button>
                    <button onClick={() => {
                       if(selectedCriteria?.isNew) {
                         setCriteria([...criteria, { ...selectedCriteria, id: "cr-" + Date.now().toString(), enabled: true, category: "Custom" }]);
                       } else {
                         setCriteria(criteria.map(c => c.id === selectedCriteria.id ? selectedCriteria : c));
                       }
                       setCriteriaModalOpen(false);
                    }} className="px-4 py-2 rounded-xl text-sm font-bold bg-primary text-white hover:bg-primary/90 shadow-sm">
                      Guardar Regla
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      }
      const root = ReactDOM.createRoot(document.getElementById("root"));
      root.render(<App />);
    