/* eslint-disable @typescript-eslint/no-explicit-any */
import { MdOpenInNew } from "react-icons/md";
import Chart from "./chart";
import { BiDownload } from "react-icons/bi";
import Link from "next/link";
import { DiPython } from "react-icons/di";
import { CgSpinner } from "react-icons/cg";
import RenderHTML from "./Render_HTML";

const GenerativeComponent = ({
    content,
    toolName,
}: {
    content: any;
    toolName: string;
}) => {
    console.log(`content ${JSON.stringify(content)}`)
    if (content?.name?.startsWith("generate_files_with_python_code")) {
        const link = `/files/${content.args?.file_name}`;

        return (
            <div className="flex items-center justify-between gap-3 border border-gray-800 rounded-xl p-2 mb-5">
                <div className="flex gap-2">
                    <DiPython size={25} color="yellow" />
                    {content.args.file_name}
                </div>
                <div className="flex">
                    <Link
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:bg-[#303030] p-1 rounded-md transition-all hover:scale-110"
                    >
                        <MdOpenInNew size={20} />
                    </Link>
                    <Link
                        href={link}
                        download
                        className="hover:bg-[#303030] p-1 rounded-md transition-all hover:scale-110"
                    >
                        <BiDownload size={20} />
                    </Link>
                </div>
            </div>
        );
    }
    if (content?.name?.startsWith("generate_chart")) {
        return <Chart data={content.args} />;
    }
    if (content?.name?.startsWith("generate_html_code")) {
        return <RenderHTML content={content.args} />;
    }

    return <div></div>;
};

export default GenerativeComponent;
