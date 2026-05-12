window.ACCESS_TOPICS = window.ACCESS_TOPICS || {};

window.ACCESS_TOPICS["understanding-database-concepts-tables-records-fields"] = {
  title: "Understanding Database Concepts (tables, records, fields)",
  module: "Introduction to Microsoft Access",
  number: 2,

  html: `

  <style>

    .lesson {
      font-family: Inter, sans-serif;
      color: #1e293b;
      line-height: 1.7;
      max-width: 820px;
    }

    .lesson-hero {
      background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
      border-radius: 16px;
      padding: 32px 36px;
      color: white;
      margin-bottom: 24px;
    }

    .lesson-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(255,255,255,0.15);
      border: 1px solid rgba(255,255,255,0.2);
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 13px;
      margin-bottom: 14px;
    }

    .lesson-hero h1 {
      font-size: 28px;
      margin: 0 0 10px;
      font-weight: 700;
      letter-spacing: -0.5px;
    }

    .lesson-hero p {
      font-size: 15px;
      opacity: 0.92;
      margin: 0;
      max-width: 620px;
    }

    .card {
      background: #ffffff;
      border-radius: 14px;
      padding: 26px 28px;
      margin-bottom: 18px;
      border: 1px solid #e2e8f0;
    }

    .card-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 17px;
      font-weight: 600;
      color: #0f172a;
      margin: 0 0 14px;
    }

    .card-title i {
      font-size: 15px;
      color: #f97316;
      background: #fff7ed;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .card p {
      font-size: 15px;
      color: #475569;
      margin: 0 0 12px;
    }

    .card p:last-child { margin-bottom: 0; }

    /* Register table */
    .register-wrap {
      overflow-x: auto;
      border-radius: 10px;
      border: 1px solid #e2e8f0;
      margin: 16px 0;
    }

    .register-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 340px;
    }

    .register-table thead {
      background: linear-gradient(135deg, #f97316, #ea580c);
      color: white;
    }

    .register-table th {
      padding: 11px 16px;
      text-align: left;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.03em;
    }

    .register-table td {
      padding: 10px 16px;
      border-bottom: 1px solid #f1f5f9;
      color: #334155;
      font-size: 14px;
      background: white;
    }

    .register-table tbody tr:last-child td { border-bottom: none; }
    .register-table tbody tr:hover td { background: #fff7ed; }

    .register-table td.highlight-row {
      background: #fff7ed;
      font-weight: 500;
      color: #c2410c;
    }

    /* Concept cards */
    .concept-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 12px;
      margin-top: 16px;
    }

    .concept-item {
      border-radius: 10px;
      padding: 18px;
      border: 1px solid #e2e8f0;
    }

    .concept-item.table-c  { background: #eff6ff; border-color: #bfdbfe; }
    .concept-item.field-c  { background: #f0fdf4; border-color: #bbf7d0; }
    .concept-item.record-c { background: #fff7ed; border-color: #fed7aa; }

    .concept-item .concept-tag {
      display: inline-block;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      padding: 3px 10px;
      border-radius: 999px;
      margin-bottom: 10px;
    }

    .concept-item.table-c  .concept-tag { background: #dbeafe; color: #1d4ed8; }
    .concept-item.field-c  .concept-tag { background: #dcfce7; color: #15803d; }
    .concept-item.record-c .concept-tag { background: #ffedd5; color: #c2410c; }

    .concept-item h4 {
      font-size: 14px;
      font-weight: 600;
      color: #0f172a;
      margin: 0 0 6px;
    }

    .concept-item p {
      font-size: 13px;
      color: #64748b;
      margin: 0;
      line-height: 1.5;
    }

    /* Summary table */
    .summary-wrap {
      overflow-x: auto;
      border-radius: 10px;
      border: 1px solid #e2e8f0;
      margin-top: 16px;
    }

    .summary-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 420px;
    }

    .summary-table thead {
      background: #f8fafc;
    }

    .summary-table th {
      padding: 11px 16px;
      text-align: left;
      font-size: 12px;
      font-weight: 600;
      color: #64748b;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      border-bottom: 1px solid #e2e8f0;
    }

    .summary-table td {
      padding: 12px 16px;
      border-bottom: 1px solid #f1f5f9;
      font-size: 14px;
      color: #334155;
    }

    .summary-table tbody tr:last-child td { border-bottom: none; }

    .summary-table td:first-child {
      font-weight: 600;
      color: #0f172a;
    }

    /* Note */
    .note {
      background: #fff7ed;
      border-left: 3px solid #f97316;
      border-radius: 0 8px 8px 0;
      padding: 13px 16px;
      font-size: 14px;
      color: #7c3b12;
      margin-top: 14px;
    }

    /* Practice */
    .practice {
      background: #0f172a;
      color: white;
      border-radius: 14px;
      padding: 26px 28px;
      margin-top: 18px;
    }

    .practice h3 {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 10px;
      color: white;
    }

    .practice p { font-size: 14px; color: #94a3b8; margin: 0 0 12px; }

    .practice ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 8px;
    }

    .practice li {
      font-size: 14px;
      color: #cbd5e1;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      line-height: 1.5;
    }

    .practice li i { color: #fb923c; font-size: 14px; margin-top: 3px; flex-shrink: 0; }

  </style>

  <div class="lesson">

    <div class="lesson-hero">
      <div class="lesson-badge">
        <i class="fa-solid fa-book-open"></i>
        Lesson 2 · Introduction to Microsoft Access
      </div>
      <h1>Understanding Database Concepts</h1>
      <p>Tables, records, and fields are the three building blocks of every database. Once you know these, everything in Access will make sense.</p>
    </div>


    <!-- Back to the register -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-rotate-left"></i>
        Back to the register
      </div>

      <p>In the last lesson, your teacher wrote down the names of every learner in the class. That list looked like this:</p>

      <div class="register-wrap">
        <table class="register-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Surname</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Thabo</td><td>Mokoena</td><td>14</td></tr>
            <tr><td>Sarah</td><td>Dlamini</td><td>15</td></tr>
            <tr><td>Ryan</td><td>Pillay</td><td>14</td></tr>
            <tr><td>Lerato</td><td>Sithole</td><td>14</td></tr>
          </tbody>
        </table>
      </div>

      <p>That entire list — everything you see above — is what MS Access calls a <strong>Table</strong>. And inside that table, there are two more things you need to identify: <strong>Fields</strong> and <strong>Records</strong>.</p>

    </div>


    <!-- What is a Table -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-table"></i>
        What is a Table?
      </div>

      <p>A table is where all your data lives. It is the foundation of your database. Every piece of information you store goes into a table.</p>

      <p>A database is not just one table — it can have many. A school database might have a table for learners, a separate table for teachers, and another for subjects. Each table stores information about one specific thing.</p>

      <div class="note">
        The whole register above is one table. Its job is to store information about learners.
      </div>

    </div>


    <!-- What is a Field -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-columns"></i>
        What is a Field?
      </div>

      <p>A field is a single column in your table. Each field stores one specific type of information — and every record in the table fills in that field.</p>

      <p>In the register above, there are three fields:</p>

      <div class="register-wrap">
        <table class="register-table">
          <thead>
            <tr>
              <th>⬇ Field: Name</th>
              <th>⬇ Field: Surname</th>
              <th>⬇ Field: Age</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Thabo</td><td>Mokoena</td><td>14</td></tr>
            <tr><td>Sarah</td><td>Dlamini</td><td>15</td></tr>
            <tr><td>Ryan</td><td>Pillay</td><td>14</td></tr>
          </tbody>
        </table>
      </div>

      <p>Think of a field as a question you ask about every person in the list. "What is their name?" is the Name field. "How old are they?" is the Age field. Every person must answer every field.</p>

      <div class="note">
        When you create a table in MS Access, the first thing you do is define your fields — you decide what categories of information you want to store.
      </div>

    </div>


    <!-- What is a Record -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-grip-lines"></i>
        What is a Record?
      </div>

      <p>A record is a single row in your table. It contains all the information stored about one specific person or thing.</p>

      <p>In the register, this highlighted row is one record — everything known about Thabo:</p>

      <div class="register-wrap">
        <table class="register-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Surname</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="highlight-row">Thabo ← one record</td>
              <td class="highlight-row">Mokoena</td>
              <td class="highlight-row">14</td>
            </tr>
            <tr><td>Sarah</td><td>Dlamini</td><td>15</td></tr>
            <tr><td>Ryan</td><td>Pillay</td><td>14</td></tr>
          </tbody>
        </table>
      </div>

      <p>Every time you add a new learner to the register, you are adding a new record. Each record is one complete entry.</p>

    </div>


    <!-- Summary -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-list-check"></i>
        All three concepts — side by side
      </div>

      <div class="concept-grid">

        <div class="concept-item table-c">
          <div class="concept-tag">Table</div>
          <h4>The whole list</h4>
          <p>All the learners together. The complete register is one table.</p>
        </div>

        <div class="concept-item field-c">
          <div class="concept-tag">Field</div>
          <h4>One column</h4>
          <p>Name, Surname, Age — each column is one field.</p>
        </div>

        <div class="concept-item record-c">
          <div class="concept-tag">Record</div>
          <h4>One row</h4>
          <p>All the details for one learner — that is one record.</p>
        </div>

      </div>

      <div class="summary-wrap">
        <table class="summary-table">
          <thead>
            <tr>
              <th>Concept</th>
              <th>What it is</th>
              <th>In the register</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Table</td>
              <td>The entire dataset</td>
              <td>The whole class register</td>
            </tr>
            <tr>
              <td>Field</td>
              <td>One column — one type of info</td>
              <td>Name, Surname, or Age</td>
            </tr>
            <tr>
              <td>Record</td>
              <td>One row — one complete entry</td>
              <td>All details for one learner</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="note">
        These three words — table, field, record — are the words MS Access uses everywhere. You will see them on every screen. Knowing them now means nothing will confuse you later.
      </div>

    </div>


    <!-- Practice -->
    <div class="practice">

      <h3><i class="fa-solid fa-pencil" style="color:#fb923c; margin-right:8px;"></i>Practice Task</h3>
      <p>Open Microsoft Access and look at any table. Answer these questions:</p>

      <ul>
        <li><i class="fa-solid fa-circle-dot"></i> How many fields does the table have? List their names.</li>
        <li><i class="fa-solid fa-circle-dot"></i> How many records does the table contain?</li>
        <li><i class="fa-solid fa-circle-dot"></i> Click on one row — what does that one record tell you?</li>
        <li><i class="fa-solid fa-circle-dot"></i> Can you identify which column is the most important field in that table?</li>
      </ul>

    </div>

  </div>

  `
};