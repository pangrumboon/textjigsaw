
var SPREADSHEET_ID = "1OHfurHgL5DH6Q5jX8JVLB1OK2dwOpYx0nDq0_c1RtHc";
var TAB_NAME = "main";

/* 
These are two variables (containers for data) that you need to replace with your own information.

1. SPREADSHEET_ID: To get your spreadsheet ID, hit Share at the top-right and make sure ANYONE WITH THE LINK CAN VIEW. Then, copy the end of your URL in your address bar after docs.google.com/spreadsheets/d/...
  
  e.g.
https://docs.google.com/spreadsheets/d/1gLyh6gv41vl9H1fBmjFrGfKip9dKkvIu6o8sccTw2lY/edit#gid=1875797309
  copy
  "1gLyh6gv41vl9H1fBmjFrGfKip9dKkvIu6o8sccTw2lY" is your spreadsheet ID.
  
  2. TAB_NAME is just the name of your spreadsheet tab. Write it as it is (it's case-sensitive!). 
    –– The default Google Sheet tab is Sheet1.
    –– This also accepts the tab number, in order
  
*/

/* 
   Link to the example spreadsheet: https://docs.google.com/spreadsheets/d/1ndp1b_EgDONxhSEa9rd6N80Y_oEvI57cNbqO9EMUIGQ/edit#gid=0
*/


$(document).ready(function () {
  $.getJSON("https://opensheet.elk.sh/" + SPREADSHEET_ID + "/" + TAB_NAME, function (data) {
    
    console.log(data); 
    
     // go over everything in data and run the code below
    data.forEach(function (entry, index) {
      
      console.log(entry);
      
      $(`<tr> 
            
            <td><img src="` + entry.image_url + `" alt="Image" style="width: 100px; height: auto;" /></td>
            <td>` + entry.Text + `</td>
         </tr>`)
        .appendTo("table");
      
       $(`<div class="image-container">
            <img src="` + entry.image_url + `" alt="Image" />
         </div>`)
        .appendTo(".image-grid");
  
    });
  });  
});
  


// thank you https://github.com/benborgers/opensheet