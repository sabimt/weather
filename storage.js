// History Management
const historyList = document.querySelector("#history-list");

function getHistory(){

    return JSON.parse(
        localStorage.getItem("weatherHistory")
    ) || [];

}
function saveAndUpdateHistory(city) {
    let history = getHistory();

    if (!history.some(item => item.toLowerCase() === city.toLowerCase())) {
        history.unshift(city); // shows newest first

        if(history.length > 10){
            history.pop();
        }
        localStorage.setItem('weatherHistory', JSON.stringify(history));
    }
    renderHistoryUI(history);
}

function renderHistoryUI(history) {
    historyList.innerHTML = history
        .map(city => `<li><button class="history-Btn">
                                                    ${city}
                            </button>
                        </li>`)
        .join('');
}
