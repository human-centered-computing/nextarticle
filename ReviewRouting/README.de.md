# NextHumanAI-Prüfpfade

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md)

1. **Prüfbasis:** Manuskript- und Forschungsrevision fixieren. Zuerst Quelle und Aussagebezug prüfen. Jedes Modell in der NextHumanAI-Rolle darf nach dem [JSON-Vertrag](review-proposal.schema.json) Lücken, Belege und Maßnahmen vorschlagen, aber nicht entscheiden oder übermitteln.
2. **Drei Optionen:** **Zurück zu NextAgora**, **zurück an die Autorenschaft in NextArticle** oder **Publikationsvorbereitung**. Die letzte Option ist weder Veröffentlichung noch Einreichung und ersetzt keine unabhängige Begutachtung.
3. **NextAgora:** Menschliche Entscheidung zur konkreten Revision erfassen. Nur eine freigegebene öffentliche Zusammenfassung der Lücken, Beleggrenzen und Abnahmekriterien übergeben. Keine privaten Texte, Daten oder Gutachten. Gleiche Themen-ID, nächste Runde; bisherige Entscheidungen bleiben erhalten.
4. **Autorenschaft:** Korrekturen bleiben in NextArticle; betroffene Prüfungen nach der Revision erneut ausführen.
5. **Publikationsvorbereitung:** Unabhängige menschliche Begutachtung, befugte Entscheidung und erforderliche Ethik- und Datenfreigaben prüfen. Keine Veröffentlichung oder Einsendung auslösen.
6. **Erneute Übergabe:** Nach jeder Runde Reife prüfen, höchstens 100 Runden. Die Autorin oder der Autor muss die neue Paketrevision ausdrücklich als ausreichend bestätigen. Alte Zustimmung gilt nicht erneut.


Der Modelladapter liefert nur einen Vorschlag. Das System prüft menschliche Autorität unabhängig. Der CLI plant ohne Nebenwirkungen; keine Live-Integration.

`node ReviewRouting/route.mjs --test`
