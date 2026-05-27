import React from "react";
import telkomselLogo from "../../assets/logo-img/telkomsel.png";
import axisLogo from "../../assets/logo-img/axis.png";
import im3lLogo from "../../assets/logo-img/im3.png";
import triLogo from "../../assets/logo-img/tri.png";
import xlLogo from "../../assets/logo-img/xl.png";
import { Paper, Typography } from "@mui/material";

const TransactionPanel = ({ transactionHistoryDatas }) => {
	return (
		<div className="space-y-4">
			{transactionHistoryDatas.length == 0 && (
				<div className="h-80  grid place-items-center">
					<Typography className="font-bold text-gray-600">
						Belum Ada Paket Yang Dibeli 😥
					</Typography>
				</div>
			)}

			{transactionHistoryDatas.length > 0 &&
				transactionHistoryDatas.map((item) => (
					<Paper
						key={item.id}
						elevation={1}
						className="p-5 rounded-2xl bg-white shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
						<div className="flex items-center gap-4">
							<div className="w-12 h-12 bg-[#EEEEEE] rounded-xl flex items-center justify-center font-bold text-xs uppercase text-gray-600 border border-gray-200">
								<img
									src={
										item.provider == "telkomsel"
											? telkomselLogo
											: item.provider == "im3"
												? im3lLogo
												: item.provider == "axis"
													? axisLogo
													: item.provider == "tri"
														? triLogo
														: item.provider == "xl"
															? xlLogo
															: null
									}
									alt=""
									className="w-8"
								/>
							</div>
							<div>
								<Typography className="font-bold text-gray-800 text-base">
									{item.package_name}
								</Typography>
								<div className="flex gap-2 items-center text-xs text-gray-400 mt-0.5">
									<span>{item.packageId}</span>
									<span>•</span>
									<span>{item.date}</span>
								</div>
							</div>
						</div>
						<div className="sm:text-right w-full sm:w-auto flex sm:flex-col justify-between sm:justify-center items-center sm:items-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
							<Typography className="font-extrabold text-[#1F6F5F] text-lg">
								Rp {item.price.toLocaleString("id-ID")}
							</Typography>
							<span className="text-xs font-bold text-[#2FA084] bg-[#6FCF97]/20 px-2.5 py-0.5 rounded-full mt-1">
								{item.status}
							</span>
						</div>
					</Paper>
				))}
		</div>
	);
};

export default TransactionPanel;
