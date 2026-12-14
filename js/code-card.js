"use strict";

const developerCode = `<span class="code-control">import</span> <span class="code-module">passion</span>

<span class="code-keyword">class</span> <span class="code-class">Developer</span>:
    <span class="code-variable">name</span> = <span class="code-string">"Fausto Gonzalez"</span>
    <span class="code-variable">focus</span> = <span class="code-bracket">[</span>
        <span class="code-string">"Python &amp; Django"</span>,
        <span class="code-string">"REST APIs"</span>,
        <span class="code-string">"Databases"</span>,
        <span class="code-string">"Front-end development"</span>,
        <span class="code-string">"JavaScript"</span>,
    <span class="code-bracket">]</span>

    <span class="code-variable">always_learning</span> = <span class="code-keyword">True</span>`;

$("#developer-code").html(developerCode);
