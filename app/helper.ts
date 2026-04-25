export function toolCall(stage: string) {
    if (stage === "initializing") {
        return "Requesting response...";
    }
    if (stage === "reasoning") {
        return "Reasoning...";
    }
    if (stage === "generate_files_with_python_code") {
        return "file is being created...! Please wait ...";
    }
    if (stage === "generate_html_code") {
        return "file is being created...! Please wait ...";
    }
    return "";
}
