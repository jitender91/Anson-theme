function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function addedHangerupdateCart() {
    try {
        let response = await fetch('/cart.js');
        let cart = await response.json();
        let targetVariant = 5728497991719;
        let secondaryVariant = 41038085324885;
        
        let totalQuantity = cart.items
            .filter(item => item.variant_id === targetVariant)
            .reduce((sum, item) => sum + item.quantity, 0);

        let existsInCart = cart.items.some(item => item.variant_id === secondaryVariant);

        console.log("Total Quantity of Variant", targetVariant, ":", totalQuantity);
        console.log("Variant", secondaryVariant, "exists in cart:", existsInCart);

        let updates = {};

        if (totalQuantity > 3 && !existsInCart) {
            updates[secondaryVariant] = 1;
        } else if (totalQuantity <= 3 && existsInCart) { 
            updates[secondaryVariant] = 0;
        } else {
            console.log("No changes needed.");
            return; // ✅ Exit early if no update is required
        }

        // **Wait 200ms before updating the cart**
        await delay(500);

        // Function to handle retries on a 429 error
        const updateCartWithRetry = async (retries = 5, delayTime = 1000) => {
            let updateResponse;

            try {
                updateResponse = await fetch('/cart/update.js', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ updates })
                });

                // If successful, process the response
                if (updateResponse.ok) {
                    let updateData = await updateResponse.json();
                    console.log("Cart updated successfully:", updateData);
                    location.reload();
                } else if (updateResponse.status === 429 && retries > 0) {
                    // Rate limit error: retry with exponential backoff
                    console.log("Rate limit exceeded, retrying...");
                    await delay(delayTime);
                    await updateCartWithRetry(retries - 1, delayTime * 2); // Exponential backoff
                } else {
                    throw new Error(`Failed to update cart. Status: ${updateResponse.status}`);
                }
            } catch (error) {
                console.error("Error updating cart:", error);
            }
        };

        // Call the function with retry logic
        await updateCartWithRetry();

    } catch (error) {
        console.error("Error:", error);
    }
}

// ✅ Run the function only if it's not already in progress
if (!window.cartUpdateInProgress) {
    window.cartUpdateInProgress = true;
    addedHangerupdateCart().finally(() => {
        window.cartUpdateInProgress = false;
    });
}


async function Delete(event)
{
    const dataIds = event.dataset.ids;
    var Indexdata = event.dataset.index;
    const cleansplitIds = dataIds.split("22195i00j55623").filter(id => id.trim() !== ''); // Filter out empty or whitespace-only IDs
    await this.clearCart(cleansplitIds,Indexdata);
}
async function clearCart(ids,Indexdata) 
{
    const updates = {};
    for (let i = 0; i < ids.length; i++) 
    {
      updates[ids[i]] = 0;
    }
    try {
      const response = await jQuery.post(window.Shopify.routes.root + 'cart/update.js', {
        updates: updates
      });
      console.log('Cart updated:', response);
      console.log('All IDs updated successfully.');
          setTimeout(function() {  location.reload(); }, 900);
    } catch (error) {
      console.error('Error updating cart:', error);
    }
}

async function myAsyncUpdateFunction(ids=0, updateFirstIndex, updateFirstIndexQty, updateFirstIndexName,RandomString) {
  const cleansplitIds = ids.split("22195i00j55623");
  var filteredArray = cleansplitIds.filter(item => item !== '');
    const removefilteredArray = filteredArray;
   let index = 0;
   const updates = {};
      try {
           var textArray = $(`span.qty2[data-randomstring="${RandomString}"]`).map(function() {
            return $(this).text();
        }).get();
    if(updateFirstIndexName=="plus")
        {
             if (removefilteredArray.length == 1) 
             {
               const newValueFirstIndexQty = parseInt(updateFirstIndexQty)+1;
                var updatedNextQty = textArray[0];
                 updates[filteredArray[0]] = newValueFirstIndexQty;
                 try {
                        const response = await jQuery.post(window.Shopify.routes.root + 'cart/update.js', {
                          updates: updates
                        });
                        console.log('Cart updated:', response);
                        console.log('All IDs updated successfully.');
                          setTimeout(function() {  location.reload(); }, 900);
                      } catch (error) {
                        console.error('Error updating cart:', error);
                      } 
             }
              if (removefilteredArray.length == 3) 
             {
                const newValueFirstIndexQty = parseInt(updateFirstIndexQty)+1;
                    const qtyArrayLength = textArray.length;
                    if(qtyArrayLength==2)
                    {
                      var updatedNextQty = textArray[0];
                      var updatedNextQty2 = textArray[1];
                      if(updatedNextQty > updatedNextQty2)
                      {
                        updatedNextQty2 = parseInt(updatedNextQty2)+1;
                        updatedNextQty = parseInt(updatedNextQty)+2;
                      }
                      else if(updatedNextQty==updatedNextQty2)
                      {
                        updatedNextQty2 = parseInt(updatedNextQty2)+1;
                        updatedNextQty = parseInt(updatedNextQty)+1;
                      }
                      else
                      {
                        updatedNextQty2 = parseInt(updatedNextQty2)+2;
                        updatedNextQty = parseInt(updatedNextQty)+1;
                      }
                         updates[filteredArray[0]] = newValueFirstIndexQty;
                         updates[filteredArray[1]] = updatedNextQty;
                         updates[filteredArray[2]] = updatedNextQty2;
                     try {
                        const response = await jQuery.post(window.Shopify.routes.root + 'cart/update.js', {
                          updates: updates
                        });
                        console.log('Cart updated:', response);
                        console.log('All IDs updated successfully.');
                             setTimeout(function() {  location.reload(); }, 900);
                      } catch (error) {
                        console.error('Error updating cart:', error);
                      }  
                    }
              }
          if(removefilteredArray.length == 2) 
             {
                   const newValueFirstIndexQty = parseInt(updateFirstIndexQty)+1;
                    const qtyArrayLength = textArray.length;
                    if(qtyArrayLength==1)
                    {
                         var updatedNextQty = textArray[0];
                          if(updatedNextQty > newValueFirstIndexQty)
                          {
                                  if ((updatedNextQty == 3 && newValueFirstIndexQty == 2) ||
                                  (updatedNextQty == 6 && newValueFirstIndexQty == 3) ||
                                  (updatedNextQty == 9 && newValueFirstIndexQty == 4) ||
                                  (updatedNextQty == 12 && newValueFirstIndexQty == 5) ||
                                  (updatedNextQty == 15 && newValueFirstIndexQty == 6) ||
                                  (updatedNextQty == 18 && newValueFirstIndexQty == 7) ||
                                  (updatedNextQty == 21 && newValueFirstIndexQty == 8) ||
                                  (updatedNextQty == 24 && newValueFirstIndexQty == 9) ||
                                  (updatedNextQty == 27 && newValueFirstIndexQty == 10) ||
                                  (updatedNextQty == 30 && newValueFirstIndexQty == 11)) 
                                  {
                                    updatedNextQty = parseInt(updatedNextQty)+3;
                                    updates[filteredArray[0]] = newValueFirstIndexQty;
                                    updates[filteredArray[1]] = updatedNextQty;
                                 }
                               else if((updatedNextQty == 2 && newValueFirstIndexQty == 2) ||
                                  (updatedNextQty == 4 && newValueFirstIndexQty == 3) ||
                                  (updatedNextQty == 6 && newValueFirstIndexQty == 4) ||
                                  (updatedNextQty == 8 && newValueFirstIndexQty == 5) ||
                                  (updatedNextQty == 10 && newValueFirstIndexQty == 6) ||
                                  (updatedNextQty == 12 && newValueFirstIndexQty == 7) ||
                                  (updatedNextQty == 14 && newValueFirstIndexQty == 8) ||
                                  (updatedNextQty == 16 && newValueFirstIndexQty == 9) ||
                                  (updatedNextQty == 18 && newValueFirstIndexQty == 10) ||
                                  (updatedNextQty == 20 && newValueFirstIndexQty == 11) ||
                                  (updatedNextQty == 22 && newValueFirstIndexQty == 12))
                                  {
                                       updatedNextQty = parseInt(updatedNextQty)+2;
                                      updates[filteredArray[0]] = newValueFirstIndexQty;
                                      updates[filteredArray[1]] = updatedNextQty;
                                  }
                                 else
                                  {
                                    updatedNextQty = parseInt(updatedNextQty)+3;
                                    updates[filteredArray[0]] = newValueFirstIndexQty;
                                    updates[filteredArray[1]] = updatedNextQty;
                                 }
                          }
                          else if(newValueFirstIndexQty > updatedNextQty)
                          {
                              updatedNextQty = parseInt(newValueFirstIndexQty);
                               updates[filteredArray[0]] = newValueFirstIndexQty;
                              updates[filteredArray[1]] = updatedNextQty;
                          }
                          else if((updatedNextQty == 2 && newValueFirstIndexQty == 2) ||
                                  (updatedNextQty == 4 && newValueFirstIndexQty == 3) ||
                                  (updatedNextQty == 6 && newValueFirstIndexQty == 4) ||
                                  (updatedNextQty == 8 && newValueFirstIndexQty == 5) ||
                                  (updatedNextQty == 10 && newValueFirstIndexQty == 6) ||
                                  (updatedNextQty == 12 && newValueFirstIndexQty == 7) ||
                                  (updatedNextQty == 14 && newValueFirstIndexQty == 8) ||
                                  (updatedNextQty == 16 && newValueFirstIndexQty == 9) ||
                                  (updatedNextQty == 18 && newValueFirstIndexQty == 10) ||
                                  (updatedNextQty == 20 && newValueFirstIndexQty == 11) ||
                                  (updatedNextQty == 22 && newValueFirstIndexQty == 12))
                          {
                               updatedNextQty = parseInt(updatedNextQty)+2;
                               updates[filteredArray[0]] = newValueFirstIndexQty;
                              updates[filteredArray[1]] = updatedNextQty;
                          }
                              
                         try {
                            const response = await jQuery.post(window.Shopify.routes.root + 'cart/update.js', {
                              updates: updates
                            });
                            console.log('Cart updated:', response);
                            console.log('All IDs updated successfully.');
                             setTimeout(function() {
                                location.reload();
                            }, 900);
                          
                          } catch (error) {
                            console.error('Error updating cart:', error);
                          }  
                    }
              }
            if(removefilteredArray.length == 4) 
             {
                const newValueFirstIndexQty = parseInt(updateFirstIndexQty)+1;
                    const qtyArrayLength = textArray.length;
                    if(qtyArrayLength==3)
                    {
                         updates[filteredArray[0]] = newValueFirstIndexQty;
                         updates[filteredArray[1]] = newValueFirstIndexQty;
                         updates[filteredArray[2]] = newValueFirstIndexQty;
                         updates[filteredArray[3]] = newValueFirstIndexQty;
                     try {
                        const response = await jQuery.post(window.Shopify.routes.root + 'cart/update.js', {
                          updates: updates
                        });
                        console.log('Cart updated:', response);
                        console.log('All IDs updated successfully.');
                            setTimeout(function() {  location.reload(); }, 900);
                      } catch (error) {
                        console.error('Error updating cart:', error);
                      }  
                    }
              }
        }
         else if(updateFirstIndexName=="minus")
        {
             if (removefilteredArray.length == 1) 
             {
               const newValueFirstIndexQty = parseInt(updateFirstIndexQty)-1;
                var updatedNextQty = textArray[0];
                 updates[filteredArray[0]] = newValueFirstIndexQty;
                 try {
                        const response = await jQuery.post(window.Shopify.routes.root + 'cart/update.js', {
                          updates: updates
                        });
                        console.log('Cart updated:', response);
                        console.log('All IDs updated successfully.');
                            setTimeout(function() {  location.reload(); }, 900);
                      } catch (error) {
                        console.error('Error updating cart:', error);
                      } 
             }
              if (removefilteredArray.length == 3) 
             {
                const newValueFirstIndexQty = parseInt(updateFirstIndexQty)-1;
                    const qtyArrayLength = textArray.length;
                    if(qtyArrayLength==2)
                    {
                      var updatedNextQty = textArray[0];
                      var updatedNextQty2 = textArray[1];
                      if(updatedNextQty > updatedNextQty2)
                      {
                        updatedNextQty2 = parseInt(updatedNextQty2)-1;
                        updatedNextQty = parseInt(updatedNextQty)-2;
                      }
                      else if(updatedNextQty==updatedNextQty2)
                      {
                        updatedNextQty2 = parseInt(updatedNextQty2)-1;
                        updatedNextQty = parseInt(updatedNextQty)-1;
                      }
                      else
                      {
                        updatedNextQty2 = parseInt(updatedNextQty2)-2;
                        updatedNextQty = parseInt(updatedNextQty)-1;
                      }
                         updates[filteredArray[0]] = newValueFirstIndexQty;
                         updates[filteredArray[1]] = updatedNextQty;
                         updates[filteredArray[2]] = updatedNextQty2;
                     try {
                        const response = await jQuery.post(window.Shopify.routes.root + 'cart/update.js', {
                          updates: updates
                        });
                        console.log('Cart updated:', response);
                        console.log('All IDs updated successfully.');
                           setTimeout(function() {  location.reload(); }, 900);

                      } catch (error) {
                        console.error('Error updating cart:', error);
                      }  
                    }
              }
          if(removefilteredArray.length == 2) 
             {
                   const newValueFirstIndexQty = parseInt(updateFirstIndexQty)-1;
                    const qtyArrayLength = textArray.length;
                    if(qtyArrayLength==1)
                    {
                         var updatedNextQty = textArray[0];
                          if(updatedNextQty > newValueFirstIndexQty)
                          {
                                  if ((updatedNextQty == 3 && newValueFirstIndexQty == 0) ||
                                  (updatedNextQty == 6 && newValueFirstIndexQty == 1) ||
                                  (updatedNextQty == 9 && newValueFirstIndexQty == 2) ||
                                  (updatedNextQty == 12 && newValueFirstIndexQty == 3) ||
                                  (updatedNextQty == 15 && newValueFirstIndexQty == 4) ||
                                  (updatedNextQty == 18 && newValueFirstIndexQty == 5) ||
                                  (updatedNextQty == 21 && newValueFirstIndexQty == 6) ||
                                  (updatedNextQty == 24 && newValueFirstIndexQty == 7) ||
                                  (updatedNextQty == 27 && newValueFirstIndexQty == 8) ||
                                  (updatedNextQty == 30 && newValueFirstIndexQty == 9)) 
                                  {
                                    updatedNextQty = parseInt(updatedNextQty)-3;
                                    updates[filteredArray[0]] = newValueFirstIndexQty;
                                    updates[filteredArray[1]] = updatedNextQty;
                                 }
                               else if((updatedNextQty == 1 && newValueFirstIndexQty == 0) ||
                                  (updatedNextQty == 2 && newValueFirstIndexQty == 1) ||
                                  (updatedNextQty == 3 && newValueFirstIndexQty == 2) ||
                                  (updatedNextQty == 4 && newValueFirstIndexQty == 3) ||
                                  (updatedNextQty == 5 && newValueFirstIndexQty == 4) ||
                                  (updatedNextQty == 6 && newValueFirstIndexQty == 5) ||
                                  (updatedNextQty == 7 && newValueFirstIndexQty == 6) ||
                                  (updatedNextQty == 8 && newValueFirstIndexQty == 7) ||
                                  (updatedNextQty == 9 && newValueFirstIndexQty == 8) ||
                                  (updatedNextQty == 10 && newValueFirstIndexQty == 9) ||
                                  (updatedNextQty == 11 && newValueFirstIndexQty == 10))
                                  {
                                       updatedNextQty = parseInt(updatedNextQty)-1;
                                      updates[filteredArray[0]] = newValueFirstIndexQty;
                                      updates[filteredArray[1]] = updatedNextQty;
                                  }
                                  else if((updatedNextQty == 2 && newValueFirstIndexQty == 0) ||
                                  (updatedNextQty == 4 && newValueFirstIndexQty == 1) ||
                                  (updatedNextQty == 6 && newValueFirstIndexQty == 2) ||
                                  (updatedNextQty == 8 && newValueFirstIndexQty == 3) ||
                                  (updatedNextQty == 10 && newValueFirstIndexQty == 4) ||
                                  (updatedNextQty == 12 && newValueFirstIndexQty == 5) ||
                                  (updatedNextQty == 14 && newValueFirstIndexQty == 6) ||
                                  (updatedNextQty == 16 && newValueFirstIndexQty == 7) ||
                                  (updatedNextQty == 18 && newValueFirstIndexQty == 8) ||
                                  (updatedNextQty == 20 && newValueFirstIndexQty == 9) ||
                                  (updatedNextQty == 22 && newValueFirstIndexQty == 10))
                                  {
                                       updatedNextQty = parseInt(updatedNextQty)-2;
                                      updates[filteredArray[0]] = newValueFirstIndexQty;
                                      updates[filteredArray[1]] = updatedNextQty;
                                  }
                                 else
                                  {
                                    updatedNextQty = parseInt(updatedNextQty)-3;
                                    updates[filteredArray[0]] = newValueFirstIndexQty;
                                    updates[filteredArray[1]] = updatedNextQty;
                                 }
                          }
                          else if(newValueFirstIndexQty > updatedNextQty)
                          {
                              updatedNextQty = parseInt(newValueFirstIndexQty);
                               updates[filteredArray[0]] = newValueFirstIndexQty;
                              updates[filteredArray[1]] = updatedNextQty;
                          }
                          else if((updatedNextQty == 2 && newValueFirstIndexQty == 0) ||
                                  (updatedNextQty == 4 && newValueFirstIndexQty == 1) ||
                                  (updatedNextQty == 6 && newValueFirstIndexQty == 2) ||
                                  (updatedNextQty == 8 && newValueFirstIndexQty == 3) ||
                                  (updatedNextQty == 10 && newValueFirstIndexQty == 4) ||
                                  (updatedNextQty == 12 && newValueFirstIndexQty == 5) ||
                                  (updatedNextQty == 14 && newValueFirstIndexQty == 6) ||
                                  (updatedNextQty == 16 && newValueFirstIndexQty == 7) ||
                                  (updatedNextQty == 18 && newValueFirstIndexQty == 8) ||
                                  (updatedNextQty == 20 && newValueFirstIndexQty == 9) ||
                                  (updatedNextQty == 22 && newValueFirstIndexQty == 10))
                          {
                               updatedNextQty = parseInt(updatedNextQty)-2;
                               updates[filteredArray[0]] = newValueFirstIndexQty;
                              updates[filteredArray[1]] = updatedNextQty;
                          }
                              
                         try {
                            const response = await jQuery.post(window.Shopify.routes.root + 'cart/update.js', {
                              updates: updates
                            });
                            console.log('Cart updated:', response);
                            console.log('All IDs updated successfully.');
                              setTimeout(function() {  location.reload(); }, 900);
                          
                          } catch (error) {
                            console.error('Error updating cart:', error);
                          }  
                    }
              }
            if(removefilteredArray.length == 4) 
             {
                const newValueFirstIndexQty = parseInt(updateFirstIndexQty)-1;
                    const qtyArrayLength = textArray.length;
                    if(qtyArrayLength==3)
                    {
                         updates[filteredArray[0]] = newValueFirstIndexQty;
                         updates[filteredArray[1]] = newValueFirstIndexQty;
                         updates[filteredArray[2]] = newValueFirstIndexQty;
                         updates[filteredArray[3]] = newValueFirstIndexQty;
                     try {
                        const response = await jQuery.post(window.Shopify.routes.root + 'cart/update.js', {
                          updates: updates
                        });
                        console.log('Cart updated:', response);
                        console.log('All IDs updated successfully.');
                         setTimeout(function() {  location.reload(); }, 900);
                      } catch (error) {
                        console.error('Error updating cart:', error);
                      }  
                    }
              }
        }
      } catch (error) {
        console.error("Error:", error);
      }
}


function delays(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function Plus(event, index, randomstring) {
    const dataIdsAttribute = event.dataset.ids;
    const updateFirstIndex = index;
    const updateFirstIndexQty = $('input#Quantity-' + updateFirstIndex).val();
    const randomstringValue = randomstring;
 await delays(800); // Adjust the delay time if necessary
    // Call async update function
    await myAsyncUpdateFunction(dataIdsAttribute, updateFirstIndex, updateFirstIndexQty, "plus", randomstringValue);
    
    // Add delay before updating the cart
   

    //await addedHangerupdateCart();
}

async function Minus(event, index, randomstring) {
    const dataIdsAttribute = event.dataset.ids;
    const updateFirstIndex = index;
    const updateFirstIndexQty = $('input#Quantity-' + updateFirstIndex).val();
    const randomstringValue = randomstring;
    await delays(800); // Adjust the delay time if necessary
    // Call async update function
    await myAsyncUpdateFunction(dataIdsAttribute, updateFirstIndex, updateFirstIndexQty, "minus", randomstringValue);

    // Add delay before updating the cart


   // await addedHangerupdateCart();
}
