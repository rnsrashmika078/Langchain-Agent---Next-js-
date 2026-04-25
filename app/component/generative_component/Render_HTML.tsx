import React from "react";

type Content = {
    html_code: string;
    file_name: string;
};
const RenderHTML = ({ content }: { content: Content }) => {
    console.log(content.html_code);

    const htmls = `
    <html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Birth Certificate Form</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background-color: #f4f4f4;
        }
        .container {
            background-color: #fff;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            max-width: 800px;
            margin: auto;
        }
        h1 {
            text-align: center;
            color: #333;
            border-bottom: 2px solid #eee;
            padding-bottom: 10px;
        }
        .form-group {
            margin-bottom: 15px;
        }
        label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
        }
        input[type="text"],
        input[type="date"],
        input[type="number"],
        textarea {
            width: 100%;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 4px;
            box-sizing: border-box;
        }
        .signature-section {
            margin-top: 30px;
            border-top: 1px solid #ccc;
            padding-top: 15px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Birth Certificate</h1>

        <form>
            <div class="form-group">
                <label for="full_name">Full Name of Child:</label>
                <input type="text" id="full_name" name="full_name" required>
            </div>

            <div class="form-group">
                <label for="date_of_birth">Date of Birth:</label>
                <input type="date" id="date_of_birth" name="date_of_birth" required>
            </div>

            <div class="form-group">
                <label for="place_of_birth">Place of Birth:</label>
                <input type="text" id="place_of_birth" name="place_of_birth" required>
            </div>

            <div class="form-group">
                <label for="father_name">Father's Name:</label>
                <input type="text" id="father_name" name="father_name" required>
            </div>

            <div class="form-group">
                <label for="mother_name">Mother's Name:</label>
                <input type="text" id="mother_name" name="mother_name" required>
            </div>

            <div class="form-group">
                <label for="weight">Birth Weight (in kg):</label>
                <input type="number" id="weight" name="weight" step="0.01" required>
            </div>

            <div class="form-group">
                <label for="certificate_number">Certificate Number:</label>
                <input type="text" id="certificate_number" name="certificate_number" readonly>
            </div>

            <div class="signature-section">
                <div>
                    <p>Signature of Father:</p>
                    <input type="text" placeholder="Signature Placeholder">
                </div>
                <div>
                    <p>Signature of Mother:</p>
                    <input type="text" placeholder="Signature Placeholder">
                </div>
            </div>
        </form>
    </div>
</body>
</html>`;
    const generate = async () => {
        const res = await fetch("http://localhost:8000/generate_pdf", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                html_code: content.html_code,
                file_name: content.file_name.split(".")[0],
            }),
        });
        console.log(res);
    };

    return (
        <div className="relative bg-white">
            <p>{content.file_name.split(".")[0]}</p>
            <iframe
                title="render form"
                className="w-full  h-[1000px] border rounded-lg"
                srcDoc={content.html_code}
            />
            <button
                onClick={generate}
                className="absolute top-10 right-10 cursor-pointer hover:bg-blue-400 transition-all text-white rounded-md bg-blue-500 p-2"
            >
                Generate PDF
            </button>
        </div>
    );
};

export default RenderHTML;
