window.ACCESS_TOPICS = window.ACCESS_TOPICS || {};
window.ACCESS_TOPICS["creating-a-form-in-design-view"] = {
  title: "Creating a Form in Design View",
  module: "Forms",
  number: 27,
  html: `
<h2>Creating a Form in Design View</h2>

<div class="info-box">
  <h4>What You Will Learn</h4>
  <ul>
    <li>What Design View is and why it is used.</li>
    <li>The key parts of the Design View environment.</li>
    <li>How to create a form from scratch using Design View.</li>
    <li>How to add and arrange controls (text boxes, labels, buttons).</li>
    <li>How to connect the form to a table.</li>
    <li>How to save and open your finished form.</li>
  </ul>
</div>

<!-- ═══════════════════════════════════════════ -->
<h3>1. What is Design View?</h3>
<p>
  <strong>Design View</strong> gives you full control over how a form looks and works.
  Unlike the Form Wizard (which builds the form for you automatically), Design View
  lets you place every label, text box, button, and image exactly where you want it.
  It is the best option when you need a custom layout or want to add special features
  to your form.
</p>

<div class="tip-box">
  <strong>Key terms to know:</strong>
  <ul>
    <li><strong>Control</strong> – Any object you place on a form (text box, label, button, etc.).</li>
    <li><strong>Bound control</strong> – A control linked to a field in a table (shows real data).</li>
    <li><strong>Unbound control</strong> – A control not linked to any field (e.g., a heading label).</li>
    <li><strong>Record Source</strong> – The table or query that supplies data to the form.</li>
    <li><strong>Form Header / Detail / Footer</strong> – The three sections of a form in Design View.</li>
  </ul>
</div>

<!-- ═══════════════════════════════════════════ -->
<h3>2. Opening Design View</h3>
<ol>
  <li>Open your Microsoft Access database.</li>
  <li>Click the <strong>Create</strong> tab on the Ribbon.</li>
  <li>In the <em>Forms</em> group, click <strong>Form Design</strong>.</li>
  <li>A blank form grid opens in Design View with a ruler along the top and left side.</li>
</ol>

<div class="tip-box">
  <strong>What you see on screen:</strong>
  <ul>
    <li><strong>Form Header</strong> – Appears at the top of every page (good for a title).</li>
    <li><strong>Detail section</strong> – The main area where you place your data fields.</li>
    <li><strong>Form Footer</strong> – Appears at the bottom (good for buttons or totals).</li>
    <li><strong>Ribbon tabs</strong> – Three new tabs appear: <em>Design</em>, <em>Arrange</em>, and <em>Format</em>.</li>
  </ul>
</div>

<!-- ═══════════════════════════════════════════ -->
<h3>3. Connecting the Form to a Table (Record Source)</h3>
<p>Before adding fields, you must tell Access which table this form will use.</p>
<ol>
  <li>Make sure the form is open in Design View.</li>
  <li>Press <strong>F4</strong> (or click the <em>Property Sheet</em> button on the Design tab) to open the <strong>Property Sheet</strong> panel on the right.</li>
  <li>Click on the <strong>Data</strong> tab inside the Property Sheet.</li>
  <li>Click the <strong>Record Source</strong> dropdown.</li>
  <li>Select the table you want (e.g., <em>tblStudents</em>).</li>
  <li>Close the Property Sheet by pressing <strong>F4</strong> again.</li>
</ol>

<!-- ═══════════════════════════════════════════ -->
<h3>4. Adding a Title to the Form Header</h3>
<ol>
  <li>Right-click the grey <strong>Form Header</strong> bar and select <strong>Form Header/Footer</strong> if it is not already visible.</li>
  <li>On the <strong>Design</strong> tab, in the Controls group, click the <strong>Label</strong> tool (the "Aa" icon).</li>
  <li>Click and drag inside the <em>Form Header</em> section to draw a label box.</li>
  <li>Type your form title, e.g., <strong>Student Information Form</strong>.</li>
  <li>Press <strong>Enter</strong> to confirm.</li>
  <li>Use the <strong>Format</strong> tab to change the font size, colour, or bold style.</li>
</ol>

<!-- ═══════════════════════════════════════════ -->
<h3>5. Adding Fields from the Table (Bound Text Boxes)</h3>
<ol>
  <li>On the <strong>Design</strong> tab, click <strong>Add Existing Fields</strong> (in the Tools group). The <em>Field List</em> panel appears on the right.</li>
  <li>You will see all the fields from your linked table (e.g., StudentID, FirstName, LastName, etc.).</li>
  <li>Double-click a field name to add it to the Detail section — OR drag it to the exact position you want.</li>
  <li>Access automatically creates a <strong>Label</strong> (field name) and a <strong>Text Box</strong> (data entry box) side by side.</li>
  <li>Repeat for each field you need on the form.</li>
</ol>

<div class="tip-box">
  <strong>Tip:</strong> To select and move multiple controls at once, hold <strong>Shift</strong> and click each one, then drag them together.
</div>

<!-- ═══════════════════════════════════════════ -->
<h3>6. Resizing and Aligning Controls</h3>
<ol>
  <li>Click a control to select it — small orange handles appear around the edges.</li>
  <li>Drag a handle to <strong>resize</strong> the control.</li>
  <li>Drag the control itself (not a handle) to <strong>move</strong> it.</li>
  <li>To align multiple controls neatly:
    <ul>
      <li>Select them all (hold Shift + click each one).</li>
      <li>Go to the <strong>Arrange</strong> tab → <em>Sizing &amp; Ordering</em> group.</li>
      <li>Use <strong>Align Left</strong>, <strong>Align Top</strong>, or <strong>Size to Tallest</strong>, etc.</li>
    </ul>
  </li>
</ol>

<!-- ═══════════════════════════════════════════ -->
<h3>7. Adding an Unbound Label (Headings or Instructions)</h3>
<ol>
  <li>On the <strong>Design</strong> tab, click the <strong>Label</strong> tool (Aa).</li>
  <li>Draw a label anywhere in the Detail section.</li>
  <li>Type your instruction text, e.g., <em>"Please fill in all fields below."</em></li>
  <li>Press <strong>Enter</strong>.</li>
  <li>Format it using the Format tab (bold, font colour, size, etc.).</li>
</ol>

<!-- ═══════════════════════════════════════════ -->
<h3>8. Changing the Background Colour of the Form</h3>
<ol>
  <li>Click on an empty area of the <strong>Detail</strong> section to select it (not a control).</li>
  <li>Go to the <strong>Format</strong> tab on the Ribbon.</li>
  <li>Click the <strong>Background Color</strong> dropdown arrow.</li>
  <li>Choose a colour from the palette.</li>
</ol>

<!-- ═══════════════════════════════════════════ -->
<h3>9. Previewing Your Form</h3>
<ol>
  <li>On the <strong>Design</strong> tab, click the <strong>View</strong> button dropdown (top-left of Ribbon).</li>
  <li>Select <strong>Form View</strong> to see how your form looks with real data.</li>
  <li>To go back and make changes, click <strong>View → Design View</strong> again.</li>
</ol>

<!-- ═══════════════════════════════════════════ -->
<h3>10. Saving the Form</h3>
<ol>
  <li>Press <strong>Ctrl + S</strong> on your keyboard.</li>
  <li>A dialog box appears asking for a form name.</li>
  <li>Type a clear name, e.g., <strong>frmStudents</strong> (the "frm" prefix helps you identify it as a form in the Navigation Pane).</li>
  <li>Click <strong>OK</strong>.</li>
  <li>Your form now appears in the Navigation Pane under <em>Forms</em>.</li>
</ol>

<!-- ═══════════════════════════════════════════ -->
<h3>📺 Watch: Helpful Video Tutorials</h3>

<p>Watch these short videos to see each step in action before you try it yourself:</p>

<div class="video-grid">

  <div class="video-card">
    <div class="video-embed">
      <iframe
        width="100%"
        height="215"
        src="https://www.youtube.com/embed/170gpXwIZl4"
        title="Access 2019 & 365 – Creating a Form in Design View"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    </div>
    <div class="video-info">
      <strong>Access 2019 &amp; 365 – Creating a Form in Design View</strong>
      <p>A clear, focused walkthrough of Design View in the latest version of Access. Great for beginners.</p>
      <span class="video-tag">⏱ Short &amp; Focused</span>
    </div>
  </div>

  <div class="video-card">
    <div class="video-embed">
      <iframe
        width="100%"
        height="215"
        src="https://www.youtube.com/embed/EjJleZHg7Ak"
        title="Create a Form in Design View – Access 2016"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    </div>
    <div class="video-info">
      <strong>Create a Form in Design View – Access 2016</strong>
      <p>Step-by-step demonstration of placing controls, setting a record source, and formatting a form.</p>
      <span class="video-tag">⏱ Beginner Friendly</span>
    </div>
  </div>

  <div class="video-card">
    <div class="video-embed">
      <iframe
        width="100%"
        height="215"
        src="https://www.youtube.com/embed/8qZZfvUZhMA"
        title="Introduction to Form Design in Microsoft Access"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    </div>
    <div class="video-info">
      <strong>Introduction to Form Design in Microsoft Access</strong>
      <p>Covers the core concepts of form design including headers, detail sections, bound controls, and saving.</p>
      <span class="video-tag">⏱ Concept Overview</span>
    </div>
  </div>

</div>

<!-- ═══════════════════════════════════════════ -->
<h3>✅ Practice Task</h3>
<div class="info-box">
  <h4>Try It Yourself</h4>
  <p>Using a database you have already created (e.g., a Students or Employees database), complete the following steps:</p>
  <ol>
    <li>Open your database in Microsoft Access.</li>
    <li>Click <strong>Create → Form Design</strong> to open a blank form in Design View.</li>
    <li>Set the <strong>Record Source</strong> to your main table using the Property Sheet (F4).</li>
    <li>Add a <strong>title label</strong> in the Form Header (e.g., "Student Registration Form").</li>
    <li>Use <strong>Add Existing Fields</strong> to add at least <strong>4 fields</strong> from your table into the Detail section.</li>
    <li>Resize and align all controls neatly.</li>
    <li>Change the <strong>background colour</strong> of the Detail section.</li>
    <li>Switch to <strong>Form View</strong> to preview your form.</li>
    <li>Save the form as <strong>frmStudents</strong> (or a relevant name).</li>
  </ol>
  <p><strong>✔ When done:</strong> Show your teacher the form in Form View with data displaying correctly.</p>
</div>

<div class="tip-box">
  <strong>Remember:</strong> Design View gives you the most flexibility. The more you practise placing and formatting controls, the faster and more confident you will become!
</div>
`
};